import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/database';
import Admin from '../models/Admin';

dotenv.config();

function readProvisioningInput() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Set ADMIN_EMAIL to a valid email address before provisioning.');
  }
  // bcrypt truncates after 72 bytes. Never accept a silently truncated password.
  if (!password || password.length < 16 || Buffer.byteLength(password, 'utf8') > 72) {
    throw new Error('ADMIN_PASSWORD needs at least 16 characters and at most 72 UTF-8 bytes.');
  }
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
    throw new Error('ADMIN_PASSWORD needs uppercase, lowercase, a number, and a symbol.');
  }
  return { email, password, name: process.env.ADMIN_NAME?.trim() || 'Cosmos Kyeremeh' };
}

async function seed(): Promise<void> {
  try {
    // Validate before connecting. The optional Next.js admin uses GitHub OAuth;
    // it does not need this legacy account or this manual script.
    const input = readProvisioningInput();
    await connectDatabase();
    if (await Admin.exists({ email: input.email })) {
      console.log('This admin already exists; no account was changed.');
      return;
    }
    await Admin.create(input);
    console.log('Admin provisioned. Credentials are never printed.');
  } catch {
    console.error('Provisioning failed. Check ADMIN_EMAIL, ADMIN_PASSWORD, and database configuration. No credentials have been logged.');
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

void seed();
