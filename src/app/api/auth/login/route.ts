import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export async function POST(req: Request) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    let user;
    let isAdmin = false;

    // Check if it's the main admin from .env
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      isAdmin = true;
      user = {
        _id: 'admin-id',
        email: ADMIN_EMAIL,
        name: 'Admin',
        fullName: 'System Administrator',
        role: 'admin'
      };
    } else {
      // Check in DB
      user = await User.findOne({ email });
      if (!user) {
        return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
      }
    }

    // Create token
    const token = jwt.sign(
      { 
        id: user._id.toString(), 
        email: user.email, 
        role: isAdmin ? 'admin' : user.role 
      },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    const response = NextResponse.json(
      { 
        message: 'Login successful', 
        user: { 
          id: user._id, 
          email: user.email, 
          name: user.name, 
          role: isAdmin ? 'admin' : user.role 
        } 
      },
      { status: 200 }
    );

    // Set cookie
    (await cookies()).set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 86400, // 1 day
      path: '/',
    });

    return response;
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json({ message: 'Internal Server Error', error: error.message }, { status: 500 });
  }
}
