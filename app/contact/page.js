export const metadata = {
  title: "Contact | Apsara's Ladies Beauty Parlour",
  description: "Contact us or visit our salon in West Marredpally, Secunderabad.",
};

export default function Contact() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1 className="text-center" style={{ marginBottom: '3rem', fontSize: '2.5rem' }}>Get in Touch</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
        <div>
          <h2 style={{ color: 'var(--color-secondary)' }}>Visit Our Salon</h2>
          <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
            <strong>Apsara's Ladies Beauty Parlour</strong><br/>
            Shop no.-3, RD no.-6, Laxmi Towers,<br/>
            behind Heritage Supermarket,<br/>
            West Marredpally, Secunderabad,<br/>
            Telangana, India - 500026
          </p>
          <div style={{ marginBottom: '2rem' }}>
            <p><strong>Phone:</strong> <a href="tel:+919293157110">+91 92931 57110</a></p>
            <p><strong>Status:</strong> <span style={{ color: 'green', fontWeight: 'bold' }}>Open Now</span> (10:00 AM - 8:00 PM)</p>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="tel:+919293157110" className="btn btn-primary">Call Us Now</a>
            <a href="https://wa.me/919293157110?text=Hi, I would like to book an appointment." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ borderColor: '#25D366', color: '#25D366' }}>WhatsApp Us</a>
          </div>
        </div>

        <div>
          <h2 style={{ color: 'var(--color-secondary)', marginBottom: '1.5rem' }}>Find Us on Google Maps</h2>
          {/* Map embed placeholder */}
          <div style={{ width: '100%', height: '300px', backgroundColor: '#eee', borderRadius: '15px', overflow: 'hidden' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.331298818228!2d78.50259831537233!3d17.44383188804473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9a3dc5f5e3b3%3A0x6b7b2b8d9c2a6f!2sWest%20Marredpally%2C%20Secunderabad%2C%20Telangana%20500026!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
