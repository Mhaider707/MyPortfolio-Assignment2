import config from './config/config.js';
import app from './server/express.js';
import mongoose from 'mongoose';

// Keep the API welcome response when there is no built React site.
app.get('/', (req, res) => {
  return res.json({ message: 'Welcome to My Portfolio application.' });
});

async function startServer() {
  try {
    await mongoose.connect(config.mongoUri);
    console.log('Connected to the database!');
  } catch (error) {
    console.error('Could not connect to MongoDB:', error.name);
    process.exitCode = 1;
    return;
  }

  app.listen(config.port, '0.0.0.0', (error) => {
    if (error) {
      console.error('Could not start the server:', error.code || error.name);
      process.exit(1);
    }

    console.log(`Server started on port ${config.port}.`);
  });
}

startServer();