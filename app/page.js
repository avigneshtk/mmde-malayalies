// Add file names from public/gallery, e.g. ["1.jpg", "2.jpg"]
const photos = [];

const email = "mmdemalayalies@gmail.com"; // change this
const instagram = "https://www.instagram.com/mmde_malayalies/";

export default function Home() {
  return (
    <main>
      <header>
        <h1>മ്മ്ടെ മലയാളീസ്</h1>
        <p>Featuring Kerala&apos;s soul: food, culture and timeless memories.</p>
        <a className="button" href="#contact">Work with us</a>
      </header>

      <section>
        <h2>Gallery</h2>
        {photos.length === 0 ? (
          <p>Photos coming soon.</p>
        ) : (
          <div className="grid">
            {photos.map((file) => (
              <img key={file} src={`/gallery/${file}`} alt="Kerala photograph" loading="lazy" />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2>For brands</h2>
        <p>42.8K followers and 5.2M views in 30 days (December 2026).</p>
        <p>We offer paid collaborations through reels, posts and stories.</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p><a href={`mailto:${email}`}>Email us</a></p>
        <p><a href={instagram}>Message us on Instagram</a></p>
      </section>
    </main>
  );
}
