export const metadata = {
  title: "Gallery | Apsara's Ladies Beauty Parlour",
  description: "View our portfolio of bridal makeup, hair styling, and beauty transformations.",
};

export default function Gallery() {
  // Placeholder images for the gallery
  const images = [
    { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80", alt: "Bridal Makeup" },
    { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80", alt: "Hair Styling" },
    { src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=600&q=80", alt: "Facial Treatment" },
    { src: "https://images.unsplash.com/photo-1483181957632-8bda974cbc91?auto=format&fit=crop&w=600&q=80", alt: "Eye Makeup" },
    { src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80", alt: "Nail Art" },
    { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80", alt: "Hair Color" },
  ];

  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1 className="text-center" style={{ marginBottom: '3rem', fontSize: '2.5rem' }}>Our Work Gallery</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {images.map((img, idx) => (
          <div key={idx} style={{ 
            borderRadius: '15px', 
            overflow: 'hidden', 
            boxShadow: 'var(--shadow)',
            aspectRatio: '4/5',
            position: 'relative'
          }}>
            <img 
              src={img.src} 
              alt={img.alt} 
              className="gallery-img"
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition)' }}
            />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
              color: 'white',
              padding: '1.5rem 1rem 1rem',
              fontWeight: '500'
            }}>
              {img.alt}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
