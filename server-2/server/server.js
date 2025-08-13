// const express = require('express');
// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const contactRoutes = require('./routes/contactRoutes');
// const cors = require('cors');

// dotenv.config();
// const app = express();

// app.use(cors());
// app.use(express.json());

// // Root route
// app.get('/', (req, res) => {
//   res.send("API is running");
// });

// // Contact form route
// app.use('/api/contact', contactRoutes);

// const authRoutes = require('./routes/authRoutes');
// app.use('/api', authRoutes);

// // 404 handler (for unknown routes)
// app.use((req, res, next) => {
//   console.warn(" 404 - Route not found:", req.originalUrl);
//   res.status(404).json({ error: 'Route not found' });
// });


// // MongoDB connection and server start
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log(" MongoDB connected");
//     app.listen(process.env.PORT, () => {
//       console.log(` Server running on port ${process.env.PORT}`);
//     });
//   })
//   .catch(err => console.error(" DB connection error:", err));



const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const contactRoutes = require('./routes/contactRoutes');
const authRoutes = require('./routes/authRoutes');
const cors = require('cors');
const path = require('path');

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.get('/api', (req, res) => {
  res.send("API is running");
});
app.use('/api/contact', contactRoutes);
app.use('/api', authRoutes);

// Serve React frontend in production
if (process.env.NODE_ENV === "production") {
  const buildPath = path.join(__dirname, 'build');
  app.use(express.static(buildPath));

  // All other routes should serve the React index.html
  app.get('*', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
  });
}

// 404 handler (only for API routes)
app.use((req, res, next) => {
  if (req.originalUrl.startsWith('/api')) {
    console.warn("404 - API Route not found:", req.originalUrl);
    return res.status(404).json({ error: 'Route not found' });
  }
  next();
});

// MongoDB connection and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => console.error("DB connection error:", err));
