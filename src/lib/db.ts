import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nexsoft-ecommerce';

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
    
    // Ensure default admin exists
    if (!(global as any).adminEnsured) {
      (global as any).adminEnsured = true;
      try {
        const User = (await import('@/models/User')).default;
        const bcrypt = (await import('bcryptjs')).default;
        
        // Remove old plain-text admin if exists
        const oldAdmin = await User.findOne({ email: 'admin@nexshop.com' });
        if (oldAdmin && !oldAdmin.password.startsWith('$')) {
           await User.deleteOne({ _id: oldAdmin._id });
           console.log('🗑️ Removed old plain-text admin account.');
        }

        const adminExists = await User.findOne({ role: 'admin' });
        if (!adminExists) {
          const hashedPassword = await bcrypt.hash('adminpassword', 12);
          await User.create({
            name: 'Admin',
            email: 'admin@nexshop.com',
            password: hashedPassword, 
            role: 'admin'
          });
          console.log('✅ Default admin account created with hashed password (admin@nexshop.com / adminpassword)');
        }
      } catch (err) {
        console.error('Failed to ensure default admin:', err);
      }
    }
    
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectToDatabase;
