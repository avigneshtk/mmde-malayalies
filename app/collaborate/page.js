const email = "mmdemalayalies@gmail.com";
const mail = `mailto:${email}?subject=Collaboration%20enquiry`;

export const metadata = { title: "Collaborate | MMDE Malayalies" };

const stats = [
  ["42.8K", "followers (December 2026)", ""],
  ["52 lakh+", "views, 23 Oct to 21 Nov", "gold"],
  ["44 lakh", "views from reels in that time", "dark"],
];

const offers = [
  ["Reels", "Short videos that show your place, product or event."],
  ["Posts", "Photo posts and carousels on our page."],
  ["Stories", "Quick shout-outs for launches, offers and events."],
];

function Cards({ items, big }) {
  return (
    <section className="wrap">
      {items.map(([title, text, color]) => (
        <div key={title} className={`card stat ${color || ""}`}>
          {big ? <strong>{title}</strong> : <h2>{title}</h2>}
          <p>{text}</p>
        </div>
      ))}
    </section>
  );
}

export default function Collaborate() {
  return (
    <main>
      <nav className="nav">
        <a href="/"><img src="/images/logo.jpg" alt="MMDE Malayalies home" /></a>
        <a className="button gold" href={mail}>Email us</a>
      </nav>

      <header className="wrap">
        <div className="text">
          <h1>Work with us</h1>
          <p>For brands, colleges, shops and creators who want to reach Malayalis.</p>
        </div>
      </header>

      <Cards items={stats} big />
      <Cards items={offers} />

      <section className="work">
        <h2>Tell us about your idea</h2>
        <p>Share who you are, what you want to promote and when.</p>
        <a className="button gold" href={mail}>Send an enquiry</a>
        {" "}
        <a className="button" target="_blank" rel="noreferrer"
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=Collaboration%20enquiry`}>
          Open in Gmail
        </a>
        <p>{email}</p>
      </section>
    </main>
  );
}
