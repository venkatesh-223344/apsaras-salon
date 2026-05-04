import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    maxlength: [60, 'Name cannot be more than 60 characters'],
  },
  phone: {
    type: String,
    required: [true, 'Please provide a phone number'],
    maxlength: [15, 'Phone cannot be more than 15 characters'],
  },
  service: {
    type: String,
    required: [true, 'Please select a service'],
  },
  date: {
    type: String,
    required: [true, 'Please select a date'],
  },
  time: {
    type: String,
    required: [true, 'Please select a time slot'],
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
