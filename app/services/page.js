export const metadata = {
  title: "Services | Apsara's Ladies Beauty Parlour",
  description: "Explore our range of beauty services including Bridal Makeup, Facials, Hair Styling, and Waxing.",
};

export default function Services() {
  const services = [
    {
      category: "Bridal Makeup",
      items: [
        { name: "HD Bridal Makeup", price: "₹15,000", desc: "Long-lasting high definition makeup perfect for photos." },
        { name: "Airbrush Makeup", price: "₹20,000", desc: "Flawless, lightweight finish for your special day." },
        { name: "Engagement Makeup", price: "₹8,000", desc: "Elegant look for pre-wedding ceremonies." },
      ]
    },
    {
      category: "Facials & Skincare",
      items: [
        { name: "Gold Facial", price: "₹1,500", desc: "Radiant glow with pure gold extracts." },
        { name: "Diamond Facial", price: "₹2,000", desc: "Skin polishing and brightening treatment." },
        { name: "Anti-Acne Treatment", price: "₹1,200", desc: "Deep cleansing and acne control." },
      ]
    },
    {
      category: "Haircut & Styling",
      items: [
        { name: "Advanced Haircut", price: "₹800", desc: "Trendy styles customized to your face shape." },
        { name: "Hair Spa", price: "₹1,500", desc: "Deep conditioning and relaxation." },
        { name: "Keratin Treatment", price: "₹4,000+", desc: "Frizz-free, smooth, and shiny hair." },
      ]
    },
    {
      category: "Waxing & Threading",
      items: [
        { name: "Full Body Wax (Rica)", price: "₹2,500", desc: "Gentle on skin, long-lasting results." },
        { name: "Eyebrow Threading", price: "₹50", desc: "Perfectly shaped brows." },
      ]
    }
  ];

  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1 className="text-center" style={{ marginBottom: '3rem', fontSize: '2.5rem' }}>Our Services</h1>
      
      {services.map((category, idx) => (
        <div key={idx} style={{ marginBottom: '4rem' }}>
          <h2 style={{ borderBottom: '2px solid var(--color-primary)', paddingBottom: '0.5rem', color: 'var(--color-secondary)' }}>
            {category.category}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
            {category.items.map((item, i) => (
              <div key={i} style={{ padding: '1.5rem', border: '1px solid #eee', borderRadius: '10px', boxShadow: 'var(--shadow)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{item.name}</h3>
                  <span style={{ fontWeight: 'bold', color: 'var(--color-secondary)' }}>{item.price}</span>
                </div>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
