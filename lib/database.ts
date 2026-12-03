import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

const connectToDatabase = async () => {
  const connectionState = mongoose.connection.readyState;

  if (connectionState === 1) {
    // console.log('Database connection has already been established.');
    return;
  }

  if (connectionState === 2) {
    // console.log('Establishing database connection...');
    return;
  }

  if (!MONGODB_URI) {
    // Counters are optional: without a database URI the site still works.
    throw new Error('MONGODB_URI is not set');
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: 'portfolio',
      bufferCommands: true,
    });
    // console.log('Database connection established successfully.');
  } catch (err: unknown) {
    // console.log('Error: ', 'Connection to database failed');
    throw new Error('Failed to connect to the database', {
      cause: err,
    });
  }
};

export default connectToDatabase;
