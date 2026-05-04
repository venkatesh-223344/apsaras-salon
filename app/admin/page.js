"use client";

import { useState, useEffect } from 'react';

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch('/api/bookings');
      const data = await res.json();
      if (data.success) {
        setBookings(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setBookings(bookings.map(b => b._id === id ? { ...b, status: newStatus } : b));
      }
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const deleteBooking = async (id) => {
    if (!confirm('Are you sure you want to delete this booking?')) return;
    
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        setBookings(bookings.filter(b => b._id !== id));
      }
    } catch (error) {
      console.error('Failed to delete booking:', error);
    }
  };

  if (loading) {
    return <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>Loading bookings...</div>;
  }

  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>Admin Dashboard</h1>
      
      <div style={{ background: 'var(--color-white)', padding: '2rem', borderRadius: '15px', boxShadow: 'var(--shadow)', overflowX: 'auto' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Recent Bookings</h2>
        
        {bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
            <thead>
              <tr style={{ background: 'var(--color-light-bg)', textAlign: 'left' }}>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Date & Time</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Client Name</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Phone</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Service</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Status</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px' }}>{new Date(b.date).toLocaleDateString()} at {b.time}</td>
                  <td style={{ padding: '12px', fontWeight: '500' }}>{b.name}</td>
                  <td style={{ padding: '12px' }}>
                    <a href={`https://wa.me/91${b.phone.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" style={{ color: '#25D366' }}>
                      {b.phone}
                    </a>
                  </td>
                  <td style={{ padding: '12px' }}>{b.service}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ 
                      padding: '4px 8px', 
                      borderRadius: '4px', 
                      fontSize: '0.85rem',
                      background: b.status === 'Pending' ? '#fff3cd' : b.status === 'Cancelled' ? '#f8d7da' : '#d4edda',
                      color: b.status === 'Pending' ? '#856404' : b.status === 'Cancelled' ? '#721c24' : '#155724'
                    }}>
                      {b.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px', display: 'flex', gap: '0.5rem' }}>
                    {b.status !== 'Confirmed' && (
                      <button onClick={() => updateStatus(b._id, 'Confirmed')} style={{ padding: '4px 8px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Confirm</button>
                    )}
                    {b.status !== 'Cancelled' && (
                      <button onClick={() => updateStatus(b._id, 'Cancelled')} style={{ padding: '4px 8px', background: '#ffc107', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Cancel</button>
                    )}
                    <button onClick={() => deleteBooking(b._id)} style={{ padding: '4px 8px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
