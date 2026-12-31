const instagram = "https://www.instagram.com/mmde_malayalies/";

const stats = [
  ["42.8K", "followers", ""],
  ["52 lakh+", "views, 23 Oct to 21 Nov", "gold"],
  ["44 lakh", "views from reels in that time", "dark"],
];

function Photo({ src, alt, caption, tilt }) {
  return (
    <figure className={`card photo ${tilt}`}>
      <img src={src} alt={alt} />
      <figcaption className="hand">{caption}</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <img src="/images/logo.jpg" alt="MMDE Malayalies logo" />
        <a className="button gold" href="/collaborate">Work with us</a>
      </nav>

      <header className="wrap">
        <div className="text">
          <p className="hand pink">since 13 January 2021</p>
          <h1>നിങ്ങളുടെ ചിത്രങ്ങൾ, നമ്മുടെ പേജ്</h1>
          <p>Started so that no photographer gets left on seen. A home for Kerala’s photos, stories and reels.</p>
          <a className="button" href={instagram}>Follow on Instagram</a>
        </div>
        <Photo src="/images/k20.jpg" alt="Handwritten 20K note with purple flowers" caption="20K, thank you!" tilt="right" />
      </header>

      <div className="ribbon">അമ്പലം ✦ പ്രകൃതി ✦ രുചി ✦ സംസ്കാരം ✦ യാത്ര ✦ Cute reels</div>

      <section className="wrap">
        {stats.map(([number, label, color]) => (
          <div key={label} className={`card stat ${color}`}>
            <strong>{number}</strong>
            <p>{label}</p>
          </div>
        ))}
      </section>

      <section className="wrap">
        <Photo src="/images/k1.jpg" alt="Handwritten 1K note on a banana leaf" caption="where it began: 1K" tilt="left" />
        <div className="text">
          <h2>നമ്മുടെ കഥ</h2>
          <p>Some pages never replied to our messages or reposted our photos. So we made a page that would.</p>
          <p className="hand">13 Jan 2021 → 1K → 20K → 42.8K</p>
          <a className="button" href="/about">Read our story</a>
        </div>
      </section>

      <section id="work" className="work">
        <h2>Work with us</h2>
        <p>For brands, colleges, businesses and creators.</p>
        <a className="button gold" href="/collaborate">See how we collaborate</a>
      </section>
    </main>
  );
}
