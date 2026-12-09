export const metadata = { robots: { index: false } };

export default function NotFound() {
  return (
    <main className="index">
      <div className="index-card">
        <h1>Не е пронајдено</h1>
        <a className="btn" href="/">Назад</a>
      </div>
    </main>
  );
}
