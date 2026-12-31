export const metadata = { title: "About | MMDE Malayalies" };

const journey = [
  ["13 January 2021", "The page starts, to support photographers."],
  ["1K", "Our first big milestone, written on a note on a banana leaf."],
  ["20K", "Celebrated with a handwritten note and purple flowers."],
  ["December 2026", "42.8K followers and growing."],
];

export default function About() {
  return (
    <main>
      <nav className="nav">
        <a href="/"><img src="/images/logo.jpg" alt="MMDE Malayalies home" /></a>
        <a className="button gold" href="/collaborate">Work with us</a>
      </nav>

      <header className="wrap">
        <div className="text">
          <h1>നമ്മുടെ കഥ</h1>
          <p>Some pages never replied to our messages or reposted our photos. So we made a page that would.</p>
        </div>
      </header>

      <section className="wrap">
        {journey.map(([when, what]) => (
          <div key={when} className="card stat">
            <h2>{when}</h2>
            <p>{what}</p>
          </div>
        ))}
      </section>

      <section className="work">
        <h2>Our vision</h2>
        <p>A home where Kerala’s photographers are seen and credited.</p>
        <a className="button gold" href="https://www.instagram.com/mmde_malayalies/">Follow our journey</a>
      </section>
    </main>
  );
}
