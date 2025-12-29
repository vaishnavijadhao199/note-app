import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import notesRoutes from './routes/notes.routes.js';
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

// simple request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

// normalize URLs with accidental spaces (%20) — redirects preserving method/body
app.use((req, res, next) => {
  const decoded = decodeURIComponent(req.originalUrl);
  const trimmed = decoded.trim();
  if (decoded !== trimmed) {
    const cleaned = encodeURI(trimmed);
    console.log(`Redirecting ${req.method} ${req.originalUrl} -> ${cleaned}`);
    return res.redirect(307, cleaned); // 307 preserves method and body
  }
  next();
});

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
}
// routing middleware
app.use(express.json());
app.use('/api/v1/noteapp', notesRoutes);

// add a root health-check and a JSON 404 for clearer errors
app.get('/', (req, res) =>
  res.json({
    ok: true,
    app: 'noteapp',
    info: 'Use /api/v1/noteapp/ping (GET) or /api/v1/noteapp/create-note (POST)'
  })
);

// catch-all 404 JSON response
app.use((req, res) => res.status(404).json({ error: 'Not Found', path: req.originalUrl }));

// start server after DB connection
start();
