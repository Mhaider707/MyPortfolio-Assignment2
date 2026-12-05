import express from 'express';
import cookieParser from 'cookie-parser';
import compress from 'compression';
import cors from 'cors';
import helmet from 'helmet';
import { existsSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import userRoutes from './routes/user.routes.js';
import authRoutes from './routes/auth.routes.js';
import contactRoutes from './routes/contact.routes.js';
import projectRoutes from './routes/project.routes.js';
import qualificationRoutes from './routes/qualification.routes.js';

const app = express();
const clientDist = fileURLToPath(new URL('../client/dist/', import.meta.url));
const clientIndex = join(clientDist, 'index.html');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());

app.use('/', userRoutes);
app.use('/', authRoutes);
app.use(cors());
app.use('/', contactRoutes);
app.use('/', projectRoutes);
app.use('/', qualificationRoutes);

// Return JSON for unknown API and authentication endpoints.
app.use(['/api', '/auth'], (req, res) => {
  return res.status(404).json({ error: 'Endpoint not found.' });
});

// Serve the React build when it is available.
if (existsSync(clientIndex)) {
  app.use(express.static(clientDist));

  // Let React Router handle direct visits to pages such as /projects.
  app.get(/.*/, (req, res, next) => {
    if (extname(req.path) || !req.accepts('html')) {
      return next();
    }

    return res.sendFile(clientIndex);
  });
}

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ error: `${err.name}: ${err.message}` });
  }

  console.error(err);
  return res.status(400).json({ error: `${err.name}: ${err.message}` });
});

export default app;