"use client";

import { useState } from 'react';

export default function Book() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: ''
  });
  const [status, setStatus] = useState({ loading: false, message: '', type: '' });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, message: '', type: '' });

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setIsSuccess(true);
        setStatus({ loading: false, message: '', type: '' });
        setFormData({ name: '', phone: '', service: '', date: '', time: '' });
      } else {
        setStatus({ loading: false, message: data.message || 'Something went wrong.', type: 'error' });
      }
    } catch (error) {
      setStatus({ loading: false, message: 'Network error. Please try again.', type: 'error' });
    }
  };

  const services = [
    "Bridal Makeup", "Party Makeup", "Gold Facial", "Diamond Facial", 
    "Advanced Haircut", "Hair Spa", "Keratin Treatment", "Full Body Wax"
  ];

  const timeSlots = [
    "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", 
    "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"
  ];

  // Get tomorrow's date for minimum booking date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', maxWidth: '600px' }}>
      <h1 className="text-center" style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>Book an Appointment</h1>
      
      <div style={{ background: 'var(--color-white)', padding: '2rem', borderRadius: '15px', boxShadow: 'var(--shadow)' }}>
        {isSuccess ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ 
              width: '80px', height: '80px', borderRadius: '50%', background: '#d4edda', 
              color: '#28a745', display: 'flex', alignItems: 'center', justifyContent: 'center', 
              margin: '0 auto 1.5rem', fontSize: '2.5rem' 
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2 style={{ marginBottom: '1rem', color: 'var(--color-primary)' }}>Booking Confirmed!</h2>
            <p style={{ marginBottom: '2rem', color: '#666', fontSize: '1.1rem', lineHeight: '1.6' }}>
              Thank you for choosing Apsara's Ladies Beauty Parlour.<br />
              We have received your booking request and will contact you shortly via WhatsApp/Call to confirm your appointment.
            </p>
            <button 
              onClick={() => setIsSuccess(false)} 
              className="btn btn-primary" 
              style={{ padding: '0.8rem 2rem', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
            >
              Book Another Appointment
            </button>
          </div>
        ) : (
          <>
            {status.message && (
              <div style={{ 
                padding: '1rem', 
                marginBottom: '1.5rem', 
                borderRadius: '8px', 
                backgroundColor: status.type === 'success' ? '#d4edda' : '#f8d7da',
                color: status.type === 'success' ? '#155724' : '#721c24'
              }}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone Number (WhatsApp preferred)</label>
            <input 
              type="tel" 
              name="phone" 
              value={formData.phone} 
              onChange={handleChange} 
              required 
              pattern="[0-9]{10}"
              maxLength="10"
              title="Please enter a valid 10-digit mobile number"
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Select Service</label>
            <select 
              name="service" 
              value={formData.service} 
              onChange={handleChange} 
              required
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            >
              <option value="">-- Choose a Service --</option>
              {services.map((s, i) => <option key={i} value={s}>{s}</option>)}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Date</label>
              <input 
                type="date" 
                name="date" 
                min={minDate}
                value={formData.date} 
                onChange={handleChange} 
                required 
                style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Time Slot</label>
              <select 
                name="time" 
                value={formData.time} 
                onChange={handleChange} 
                required
                style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              >
                <option value="">-- Time --</option>
                {timeSlots.map((t, i) => <option key={i} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', opacity: status.loading ? 0.7 : 1 }} disabled={status.loading}>
            {status.loading && (
              <svg className="spinner" viewBox="0 0 50 50" style={{ width: '20px', height: '20px', animation: 'spin 1s linear infinite' }}>
                <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="90, 150" strokeLinecap="round"></circle>
              </svg>
            )}
            {status.loading ? 'Confirming...' : 'Confirm Booking'}
          </button>
          
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes spin {
              100% { transform: rotate(360deg); }
            }
          `}} />
        </form>
        </>
        )}
      </div>
    </div>
  );
}
