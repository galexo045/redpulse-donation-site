const db = require('../db/database'); // Import database connection
const bcrypt = require('bcrypt'); // For password hashing
const jwt = require('jsonwebtoken'); // For generating tokens
const emailService = require('../utils/emailService'); // For sending emails

// User registration
exports.registerUser = async (req, res) => {
    const { name, number, email, bloodGroup, sex, locality, role } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const newUser = {
            name,
            number,
            email,
            bloodGroup,
            sex,
            locality,
            role,
            password: hashedPassword
        };

        // Insert new user into the database
        const result = await db.query('INSERT INTO users SET ?', newUser);
        res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error });
    }
};

// User login
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (user.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user[0].password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user[0].id, role: user[0].role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
};