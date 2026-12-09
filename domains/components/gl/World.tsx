'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { Site } from '@/lib/sites';
import { NOISE } from './noise';
import { bindPointer, pointer, stepPointer } from './pointer';

/*
 * The WebGL wallpaper: one flowing colour field (the hub's blobs, now a
 * domain-warped noise shader) and one small 3D world per domain.
 * Loaded client-only by Backdrop.tsx; the CSS scene stays underneath as the
 * first paint and the reduced-motion / no-WebGL fallback.
 */

const col = (hex: string) => new THREE.Color(hex);
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

/* ---------- Sky: the flowing colour field behind everything ---------- */

function Sky({ site }: { site: Site }) {
  const { size } = useThree();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2() },
      uBase: { value: col(site.base) },
      uA: { value: col(site.blobs[0]) },
      uB: { value: col(site.blobs[1]) },
      uC: { value: col(site.blobs[2]) },
    }),
    [site],
  );
  useEffect(() => {
    uniforms.uRes.value.set(size.width, size.height);
  }, [size, uniforms]);
  useFrame((_, dt) => {
    uniforms.uTime.value += dt;
    uniforms.uPointer.value.set(pointer.x, pointer.y);
  });
  return (
    <mesh renderOrder={-10} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        depthWrite={false}
        depthTest={false}
        uniforms={uniforms}
        vertexShader={`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }`}
        fragmentShader={`
          ${NOISE}
          uniform float uTime; uniform vec2 uRes; uniform vec2 uPointer;
          uniform vec3 uBase, uA, uB, uC;
          varying vec2 vUv;
          void main(){
            float ar=uRes.x/uRes.y;
            vec2 p=vUv; p.x*=ar;
            float t=uTime*0.045;
            vec2 m=uPointer*0.08;
            vec2 q=vec2(snoise(vec3(p*0.9+m,t)), snoise(vec3(p*0.9+vec2(5.2,1.3)-m,t)));
            vec2 r=vec2(snoise(vec3(p*1.2+q*1.6+vec2(1.7,9.2),t*1.4)), snoise(vec3(p*1.2+q*1.6+vec2(8.3,2.8),t*1.4)));
            float n=snoise(vec3(p*0.8+r*1.2,t*0.7));
            vec3 c=uBase;
            c=mix(c,uA,smoothstep(0.05,1.1,q.x+vUv.y*0.4)*0.5);
            c=mix(c,uB,smoothstep(0.2,1.2,r.y)*0.35);
            c=mix(c,uC,smoothstep(0.0,1.1,n-vUv.y*0.3+0.2)*0.42);
            vec2 pp=(uPointer*0.5+0.5); pp.x*=ar;
            c+=uA*0.10*smoothstep(0.75,0.0,distance(p,pp));
            float v=length((vUv-0.5)*vec2(1.1,1.4));
            c*=mix(1.0,0.45,smoothstep(0.35,0.95,v));
            c+=(fract(sin(dot(vUv*uRes+fract(uTime)*91.0,vec2(12.9898,78.233)))*43758.5453)-0.5)*0.04;
            gl_FragColor=vec4(c,1.0);
          }`}
      />
    </mesh>
  );
}

/* ---------- Camera: drifts toward the pointer ---------- */

function Rig({ pos, look, sway = 0.5 }: { pos: [number, number, number]; look: [number, number, number]; sway?: number }) {
  const target = useMemo(() => new THREE.Vector3(...look), [look]);
  useFrame(({ camera, clock }, dt) => {
    stepPointer(dt);
    const t = clock.elapsedTime;
    camera.position.set(
      pos[0] + pointer.x * sway + Math.sin(t * 0.13) * 0.08,
      pos[1] + pointer.y * sway * 0.5 + Math.sin(t * 0.17) * 0.05,
      pos[2],
    );
    camera.lookAt(target);
  });
  return null;
}

/* ---------- torta: sprinkles and sugar pearls tumbling down ---------- */

function Sprinkles() {
  const COUNT = 170;
  const PEARLS = 40;
  const rods = useRef<THREE.InstancedMesh>(null);
  const pearls = useRef<THREE.InstancedMesh>(null);
  const palette = ['#ffd6e2', '#ffe8b8', '#ff7aa8', '#fff4ea', '#c9b6ff', '#9fe3d0', '#ffb36b'];
  const items = useMemo(
    () =>
      Array.from({ length: COUNT + PEARLS }, (_, i) => ({
        x: (rand(i + 1) - 0.5) * 16,
        y: (rand(i + 2) - 0.5) * 12,
        z: -7 + rand(i + 3) * 8,
        speed: 0.35 + rand(i + 4) * 0.55,
        rx: rand(i + 5) * 6,
        ry: rand(i + 6) * 6,
        spin: (rand(i + 7) - 0.5) * 2.4,
        sway: rand(i + 8) * 6,
      })),
    [],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  // A phone shows a narrow slice of the field, so the same count reads as a crowd over the text: draw fewer.
  const narrow = useThree((s) => s.size.width < 600);

  useEffect(() => {
    if (rods.current) rods.current.count = narrow ? 70 : COUNT;
    if (pearls.current) pearls.current.count = narrow ? 16 : PEARLS;
  }, [narrow]);

  useEffect(() => {
    const c = new THREE.Color();
    for (let i = 0; i < COUNT; i++) rods.current?.setColorAt(i, c.set(palette[i % palette.length]));
    for (let i = 0; i < PEARLS; i++) pearls.current?.setColorAt(i, c.set(i % 3 ? '#fff4ea' : '#ffd6e2'));
    if (rods.current?.instanceColor) rods.current.instanceColor.needsUpdate = true;
    if (pearls.current?.instanceColor) pearls.current.instanceColor.needsUpdate = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    items.forEach((it, i) => {
      it.y -= it.speed * dt;
      if (it.y < -6.5) it.y = 6.5;
      it.rx += it.spin * dt;
      it.ry += it.spin * 0.7 * dt;
      dummy.position.set(it.x + Math.sin(t * 0.5 + it.sway) * 0.25, it.y, it.z);
      dummy.rotation.set(it.rx, it.ry, it.rx * 0.5);
      dummy.updateMatrix();
      if (i < COUNT) rods.current?.setMatrixAt(i, dummy.matrix);
      else pearls.current?.setMatrixAt(i - COUNT, dummy.matrix);
    });
    if (rods.current) rods.current.instanceMatrix.needsUpdate = true;
    if (pearls.current) pearls.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color="#fff2e6" />
      <pointLight position={[-4, -2, 2]} intensity={6} color="#ff7aa8" />
      <instancedMesh ref={rods} args={[undefined, undefined, COUNT]}>
        <capsuleGeometry args={[0.055, 0.3, 4, 10]} />
        <meshStandardMaterial roughness={0.35} metalness={0} />
      </instancedMesh>
      <instancedMesh ref={pearls} args={[undefined, undefined, PEARLS]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshStandardMaterial roughness={0.15} metalness={0.3} />
      </instancedMesh>
    </>
  );
}

/* ---------- plac: rolling surveyed land with a marked plot ---------- */

function Land({ accent }: { accent: string }) {
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uColor: { value: col(accent) } }), [accent]);
  const plot = useRef<THREE.LineSegments>(null);
  useFrame(({ clock }, dt) => {
    uniforms.uTime.value += dt;
    if (plot.current) {
      const m = plot.current.material as THREE.LineBasicMaterial;
      m.opacity = 0.55 + Math.sin(clock.elapsedTime * 1.6) * 0.3;
    }
  });
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.4, -8]}>
        <planeGeometry args={[44, 34, 220, 170]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          uniforms={uniforms}
          vertexShader={`
            ${NOISE}
            uniform float uTime; varying vec2 vW; varying float vH; varying float vD;
            void main(){
              vec3 p=position;
              vec2 w=vec2(p.x, p.y-uTime*0.55);
              float h=snoise(vec3(w*0.1,0.0))*2.6+snoise(vec3(w*0.3,3.0))*0.5;
              h*=smoothstep(1.4,7.0,abs(p.x));
              h=max(h,-0.2);
              p.z+=h;
              vW=w; vH=h;
              vec4 mv=modelViewMatrix*vec4(p,1.0);
              vD=-mv.z;
              gl_Position=projectionMatrix*mv;
            }`}
          fragmentShader={`
            uniform vec3 uColor; varying vec2 vW; varying float vH; varying float vD;
            void main(){
              vec2 g=vW*0.75;
              vec2 a=abs(fract(g-0.5)-0.5)/fwidth(g);
              float line=1.0-min(min(a.x,a.y),1.0);
              float fade=smoothstep(32.0,4.0,vD)*smoothstep(0.5,2.5,vD);
              float lift=0.35+smoothstep(-0.2,1.6,vH)*0.65;
              gl_FragColor=vec4(uColor, (line*1.0*lift+0.05)*fade);
            }`}
        />
      </mesh>
      <lineSegments ref={plot} position={[0, -1.38, -5.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <edgesGeometry args={[new THREE.PlaneGeometry(2.6, 2.6)]} />
        <lineBasicMaterial color={accent} transparent opacity={0.8} />
      </lineSegments>
    </>
  );
}

/* ---------- tel: a planet of points, signal pulses running across it ---------- */

function Signal({ a, b, accent }: { a: string; b: string; accent: string }) {
  const N = 16000;
  const group = useRef<THREE.Points>(null);
  const { geometry, uniforms } = useMemo(() => {
    const pos = new Float32Array(N * 3);
    const rnd = new Float32Array(N);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      pos.set([Math.cos(th) * r, y, Math.sin(th) * r], i * 3);
      rnd[i] = rand(i);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1));
    return {
      geometry: g,
      uniforms: {
        uTime: { value: 0 },
        uPx: { value: 1 },
        uA: { value: col(a) },
        uB: { value: col(b) },
        uHi: { value: col(accent) },
      },
    };
  }, [a, b, accent]);
  const { gl } = useThree();
  useFrame((_, dt) => {
    uniforms.uTime.value += dt;
    uniforms.uPx.value = gl.getPixelRatio();
    if (group.current) group.current.rotation.y += dt * 0.04;
  });
  return (
    <points ref={group} geometry={geometry} position={[0, -5.1, -1]} scale={4}>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`
          attribute float aRand; uniform float uTime; uniform float uPx; varying float vGlow; varying float vRim;
          void main(){
            vec3 d=normalize(position);
            float glow=0.0;
            for(int k=0;k<3;k++){
              vec3 src=normalize(vec3(sin(float(k)*2.1),cos(float(k)*1.3)+0.6,sin(float(k)*3.7+1.0)));
              float ang=acos(clamp(dot(d,src),-1.0,1.0));
              float w=fract(uTime*0.12+float(k)*0.33)*3.4;
              glow+=smoothstep(0.14,0.0,abs(ang-w))*(1.0-w/3.4);
            }
            vGlow=min(glow,1.0);
            vec3 p=position*(1.0+vGlow*0.05);
            vec4 mv=modelViewMatrix*vec4(p,1.0);
            vec3 n=normalize(normalMatrix*d);
            vRim=1.0-abs(dot(n,normalize(-mv.xyz)));
            gl_PointSize=(2.0+aRand*2.0+vGlow*7.0)*uPx*(14.0/-mv.z);
            gl_Position=projectionMatrix*mv;
          }`}
        fragmentShader={`
          uniform vec3 uA, uB, uHi; varying float vGlow; varying float vRim;
          void main(){
            float r=length(gl_PointCoord-0.5);
            if(r>0.5) discard;
            float s=smoothstep(0.5,0.0,r);
            vec3 c=mix(mix(uA,uB,vRim),uHi,vGlow);
            gl_FragColor=vec4(c*s*1.6,(0.35+vRim*0.8+vGlow)*s);
          }`}
      />
    </points>
  );
}

/* ---------- more: open sea under the colour sky ---------- */

function Sea({ deep, shallow, glint }: { deep: string; shallow: string; glint: string }) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeep: { value: col(deep) },
      uShallow: { value: col(shallow) },
      uGlint: { value: col(glint) },
    }),
    [deep, shallow, glint],
  );
  useFrame((_, dt) => {
    uniforms.uTime.value += dt;
  });
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.3, -14]}>
      <planeGeometry args={[70, 40, 280, 160]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          ${NOISE}
          uniform float uTime; varying float vH; varying vec3 vN; varying vec3 vView; varying float vD;
          float wv(vec2 p, vec2 d, float f, float a, float s){ return a*sin(dot(p,normalize(d))*f+uTime*s); }
          float height(vec2 p){
            return wv(p,vec2(1.0,0.25),0.45,0.32,0.9)
                 + wv(p,vec2(-0.35,1.0),0.8,0.16,1.3)
                 + wv(p,vec2(0.7,0.9),1.5,0.07,2.0)
                 + wv(p,vec2(-0.9,0.4),2.6,0.03,2.8)
                 + snoise(vec3(p*0.22,uTime*0.12))*0.28;
          }
          void main(){
            vec3 p=position;
            float h=height(p.xy);
            float e=0.08;
            float hx=height(p.xy+vec2(e,0.0));
            float hy=height(p.xy+vec2(0.0,e));
            vec3 n=normalize(vec3(h-hx,h-hy,e));
            p.z+=h; vH=h;
            vec4 wp=modelMatrix*vec4(p,1.0);
            vN=normalize(mat3(modelMatrix)*n);
            vView=normalize(cameraPosition-wp.xyz);
            vec4 mv=viewMatrix*wp; vD=-mv.z;
            gl_Position=projectionMatrix*mv;
          }`}
        fragmentShader={`
          uniform vec3 uDeep, uShallow, uGlint; varying float vH; varying vec3 vN; varying vec3 vView; varying float vD;
          void main(){
            vec3 n=normalize(vN);
            float fres=pow(1.0-max(dot(n,vView),0.0),3.0);
            vec3 c=mix(uDeep,uShallow,smoothstep(-0.4,0.5,vH));
            c=mix(c,uShallow*1.3,fres*0.6);
            vec3 sun=normalize(vec3(0.2,0.35,-1.0));
            float spec=pow(max(dot(reflect(-vView,n),sun),0.0),60.0);
            c+=uGlint*spec*1.4;
            c+=vec3(1.0)*smoothstep(0.42,0.6,vH)*0.12;
            float fade=smoothstep(34.0,12.0,vD);
            gl_FragColor=vec4(c,fade);
          }`}
      />
    </mesh>
  );
}

/* ---------- vila: a low sun, layered hills, warm dust in the air ---------- */

function Hill({ z, color, seed, height, y }: { z: number; color: string; seed: number; height: number; y: number }) {
  const uniforms = useMemo(
    () => ({ uColor: { value: col(color) }, uSeed: { value: seed }, uH: { value: height } }),
    [color, seed, height],
  );
  return (
    <mesh position={[0, y, z]}>
      <planeGeometry args={[60, 10]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`}
        fragmentShader={`
          ${NOISE}
          uniform vec3 uColor; uniform float uSeed; uniform float uH; varying vec2 vUv;
          void main(){
            float x=vUv.x*6.0;
            float ridge=0.5+uH*(snoise(vec3(x*0.5,uSeed,0.0))*0.6+snoise(vec3(x*1.3,uSeed+4.0,0.0))*0.25);
            float a=smoothstep(ridge+0.004,ridge-0.004,vUv.y);
            gl_FragColor=vec4(uColor,a);
          }`}
      />
    </mesh>
  );
}

function Dusk({ sun }: { sun: string }) {
  const sunRef = useRef<THREE.Mesh>(null);
  // On a phone the right side of the scene is out of view: bring the sun in, low behind the hills.
  const narrow = useThree((s) => s.size.width < 600);
  const [sunX, sunY] = narrow ? [2.2, -3.4] : [7.5, -2.1];
  const dust = useRef<THREE.Points>(null);
  const N = 260;
  const sunUniforms = useMemo(() => ({ uColor: { value: col(sun) } }), [sun]);
  const { geometry, uniforms } = useMemo(() => {
    const pos = new Float32Array(N * 3);
    const rnd = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos.set([(rand(i) - 0.5) * 18, (rand(i + 50) - 0.5) * 9, -6 + rand(i + 99) * 7], i * 3);
      rnd[i] = rand(i + 7);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1));
    return { geometry: g, uniforms: { uTime: { value: 0 }, uPx: { value: 1 }, uColor: { value: col('#ffd9a0') } } };
  }, []);
  const { gl } = useThree();
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    uniforms.uTime.value += dt;
    uniforms.uPx.value = gl.getPixelRatio();
    if (sunRef.current) sunRef.current.position.y = sunY + Math.sin(t * 0.08) * 0.9;
    if (dust.current) dust.current.rotation.y = Math.sin(t * 0.05) * 0.08;
  });
  return (
    <>
      <mesh ref={sunRef} position={[sunX, sunY, -16]}>
        <planeGeometry args={[16, 16]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          uniforms={sunUniforms}
          vertexShader={`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`}
          fragmentShader={`
            uniform vec3 uColor; varying vec2 vUv;
            void main(){
              float d=length(vUv-0.5);
              float disc=smoothstep(0.105,0.1,d);
              float glow=pow(smoothstep(0.5,0.0,d),3.0)*1.1;
              vec3 c=mix(uColor,vec3(1.0,0.86,0.62),disc*0.6);
              gl_FragColor=vec4(c,clamp(disc+glow*0.75,0.0,1.0));
            }`}
        />
      </mesh>
      <Hill z={-12} y={-3.2} color="#7a3a1c" seed={1.3} height={0.22} />
      <Hill z={-9} y={-3.6} color="#45200f" seed={7.1} height={0.18} />
      <Hill z={-6} y={-3.7} color="#1f0c06" seed={3.9} height={0.14} />
      <points ref={dust} geometry={geometry}>
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={uniforms}
          vertexShader={`
            attribute float aRand; uniform float uTime; uniform float uPx; varying float vA;
            void main(){
              vec3 p=position;
              p.y=mod(p.y+uTime*(0.12+aRand*0.2)+4.5,9.0)-4.5;
              p.x+=sin(uTime*0.4+aRand*20.0)*0.3;
              vA=(0.4+0.6*sin(uTime*(1.0+aRand*2.0)+aRand*30.0))*smoothstep(4.5,2.5,abs(p.y));
              vec4 mv=modelViewMatrix*vec4(p,1.0);
              gl_PointSize=(3.0+aRand*5.0)*uPx*(8.0/-mv.z);
              gl_Position=projectionMatrix*mv;
            }`}
          fragmentShader={`
            uniform vec3 uColor; varying float vA;
            void main(){
              float s=smoothstep(0.5,0.0,length(gl_PointCoord-0.5));
              gl_FragColor=vec4(uColor*s,s*vA*0.8);
            }`}
        />
      </points>
    </>
  );
}

/* ---------- One world per domain ---------- */

function Worldfor({ site }: { site: Site }) {
  switch (site.key) {
    case 'torta':
      return (
        <>
          <Rig pos={[0, 0, 6]} look={[0, 0, 0]} sway={0.6} />
          <Sprinkles />
        </>
      );
    case 'plac':
      return (
        <>
          <Rig pos={[0, 0.9, 6]} look={[0, -0.3, -4]} sway={0.7} />
          <Land accent={site.accent} />
        </>
      );
    case 'tel':
      return (
        <>
          <Rig pos={[0, 0, 7]} look={[0, -0.6, 0]} sway={0.5} />
          <Signal a={site.blobs[0]} b={site.blobs[2]} accent={site.accent} />
        </>
      );
    case 'more':
      return (
        <>
          <Rig pos={[0, 0.7, 6]} look={[0, 0.1, -10]} sway={0.5} />
          <Sea deep="#03202d" shallow="#1689a0" glint={site.blobs[2]} />
        </>
      );
    case 'vila':
      return (
        <>
          <Rig pos={[0, 0, 6]} look={[0, -0.2, -6]} sway={0.6} />
          <Dusk sun="#ffa64d" />
        </>
      );
  }
}

export default function World({ site, onReady }: { site: Site; onReady: () => void }) {
  useEffect(bindPointer, []);
  return (
    <Canvas
      flat
      linear
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      camera={{ position: [0, 0, 6], fov: 50, near: 0.1, far: 80 }}
      onCreated={() => requestAnimationFrame(onReady)}
    >
      <Sky site={site} />
      <Worldfor site={site} />
    </Canvas>
  );
}
