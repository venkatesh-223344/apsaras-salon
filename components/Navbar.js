import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <Link href="/" className="logo">
          ✨ Apsara's
        </Link>
        <ul className="nav-links">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/gallery">Gallery</Link></li>
          <li><Link href="/reviews">Reviews</Link></li>
          <li><Link href="/contact">Contact</Link></li>
          <li>
            <Link href="/book" className="btn btn-primary" style={{ padding: '8px 20px' }}>
              Book Now
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
