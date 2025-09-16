const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const authRoutes = require('./controllers/authController');
const matchRoutes = require('./controllers/matchController');
const rewardRoutes = require('./controllers/rewardController');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true,
}));

// Static files
app.use(express.static('public'));

// Routes
app.use('/auth', authRoutes);
app.use('/match', matchRoutes);
app.use('/reward', rewardRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});