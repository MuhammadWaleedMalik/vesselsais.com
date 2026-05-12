import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import connectDB from '@/lib/db';
import Config from '@/models/Config';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

async function isAdmin() {
  const token = (await cookies()).get('token')?.value;
  if (!token) return false;
  try {
    const decoded: any = jwt.verify(token, JWT_SECRET);
    return decoded.role === 'admin';
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    await connectDB();
    const configs = await Config.find({});
    const configMap = configs.reduce((acc, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});
    return NextResponse.json({ config: configMap });
  } catch (error: any) {
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
  }

  try {
    await connectDB();
    const data = await req.json();

    for (const [key, value] of Object.entries(data)) {
      await Config.findOneAndUpdate(
        { key },
        { value },
        { upsert: true, new: true }
      );
    }

    return NextResponse.json({ message: 'Configuration updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
