import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    // Check if slot is already booked (prevent double booking)
    const existingBooking = await Booking.findOne({
      date: body.date,
      time: body.time,
      status: { $ne: 'Cancelled' } // Allow if previous was cancelled
    });

    if (existingBooking) {
      return NextResponse.json(
        { success: false, message: 'This time slot is already booked. Please choose another.' },
        { status: 400 }
      );
    }

    const booking = await Booking.create(body);
    return NextResponse.json({ success: true, data: booking }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 400 });
  }
}

export async function GET() {
  try {
    await dbConnect();
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: bookings }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 400 });
  }
}
