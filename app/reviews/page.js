export const metadata = {
  title: "Reviews | Apsara's Ladies Beauty Parlour",
  description: "Read what our lovely clients have to say about our beauty services in Secunderabad.",
};

export default function Reviews() {
  const reviews = [
    { name: "Priya Sharma", rating: 5, text: "Got my bridal makeup done here and I was absolutely thrilled with the result! The staff is very professional and uses high-quality products." },
    { name: "Anjali Desai", rating: 5, text: "Best place for a relaxing facial in West Marredpally. The ambiance is very soothing and the gold facial gave me an instant glow." },
    { name: "Sneha Reddy", rating: 4, text: "I regularly visit Apsara's for my haircut and threading. They always do a neat job. Highly recommend booking an appointment beforehand as they can get busy." },
    { name: "Kavya Menon", rating: 5, text: "Tried the keratin treatment. My hair feels incredibly soft and frizz-free. The stylist was very patient and explained the aftercare well." },
  ];

  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1 className="text-center" style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Customer Reviews</h1>
      <p className="text-center" style={{ marginBottom: '3rem', color: '#666', fontSize: '1.1rem' }}>See what our clients say about us</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {reviews.map((review, idx) => (
          <div key={idx} style={{ 
            background: 'var(--color-white)', 
            padding: '2rem', 
            borderRadius: '15px', 
            boxShadow: 'var(--shadow)',
            borderTop: '4px solid var(--color-primary)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0 }}>{review.name}</h3>
              <div style={{ color: 'var(--color-secondary)' }}>
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </div>
            </div>
            <p style={{ color: '#555', fontStyle: 'italic' }}>"{review.text}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}
