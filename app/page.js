import Link from 'next/link';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Your Trusted Ladies Beauty Parlour in Secunderabad</h1>
          <p>Bridal, Hair & Skin Services with Expert Care</p>
          <div className="hero-btns">
            <Link href="/book" className="btn btn-primary">Book Appointment</Link>
            <a href="tel:+919293157110" className="btn btn-outline">Call Now</a>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 className="text-center" style={{ textAlign: 'center' }}>Our Signature Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">👰</div>
              <h3>Bridal Makeup</h3>
              <p>Flawless, long-lasting makeup for your special day.</p>
              <Link href="/services" style={{ color: 'var(--color-secondary)', marginTop: '1rem', display: 'inline-block' }}>Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">✨</div>
              <h3>Facials & Skincare</h3>
              <p>Rejuvenating treatments tailored to your skin type.</p>
              <Link href="/services" style={{ color: 'var(--color-secondary)', marginTop: '1rem', display: 'inline-block' }}>Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">✂️</div>
              <h3>Hair Styling</h3>
              <p>Trendy cuts, colors, and treatments from expert stylists.</p>
              <Link href="/services" style={{ color: 'var(--color-secondary)', marginTop: '1rem', display: 'inline-block' }}>Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--color-light-bg)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Special Festive Offer! 🎉</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Get 20% off on all Bridal Packages this season.</p>
          <Link href="/book" className="btn btn-primary">Claim Offer</Link>
        </div>
      </section>
    </>
  );
}
