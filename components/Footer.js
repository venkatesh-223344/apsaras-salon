import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>Apsara's Ladies Beauty Parlour</h3>
            <p>Your trusted destination for bridal makeup, haircare, and skincare in Secunderabad.</p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <p><Link href="/services">Services</Link></p>
            <p><Link href="/gallery">Gallery</Link></p>
            <p><Link href="/contact">Contact</Link></p>
            <p><Link href="/book">Book Appointment</Link></p>
          </div>
          <div>
            <h3>Contact Us</h3>
            <p>Shop no.-3, RD no.-6, Laxmi Towers</p>
            <p>Behind Heritage Supermarket</p>
            <p>West Marredpally, Secunderabad 500026</p>
            <p>Phone: +91 92931 57110</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Apsara's Ladies Beauty Parlour. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
