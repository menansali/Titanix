import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Statement from '@/components/home/Statement';
import SelectedWork from '@/components/home/SelectedWork';
import Services from '@/components/home/Services';
import Studio from '@/components/Studio';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Dock from '@/components/Dock';
import { OFFERS, PROJECTS } from '@/lib/data';
import { getLive, getRatings } from '@/lib/appstore';
import { showcase } from '@/lib/showcase';

export default async function Home() {
  const [ratings, live] = await Promise.all([getRatings(), getLive()]);
  const icons = PROJECTS.filter((p) => p.icon && p.url?.includes('apps.apple.com')).map((p) => ({
    slug: p.slug,
    src: p.icon!,
    title: p.title.split(':')[0],
  }));
  const after = ratings
    ? `are where we test it, and ${ratings.average.toFixed(1)}★ across ${ratings.count} App Store ratings is how we know it works.`
    : 'are where we test everything before it reaches yours.';

  return (
    <>
      <Navbar />
      <main>
        <Hero ratings={ratings} icons={icons} />
        <Statement before="We draw every screen, then write the code. Our own apps" after={after} icons={icons} />
        <SelectedWork items={showcase(live)} />
        <Services prices={Object.fromEntries(OFFERS.flatMap((o) => (o.from ? [[o.id, o.from]] : [])))} />
        <Studio />
        <Contact />
      </main>
      <Footer />
      <Dock />
    </>
  );
}
