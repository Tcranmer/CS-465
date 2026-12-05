const jwt = require('jsonwebtoken');
const Customer = require('../../app_api/models/customer');

// Register a new customer
const register = async (req, res, next) => {
    try {
        // Validate required fields
        const { firstName, lastName, username, email, password } = req.body;

        if (!firstName || !lastName || !username || !email || !password) {
            return res.status(400).render('register', {
                title: 'Travlr Getaways - Register',
                current_register: true,
                layout: 'layouts/layout',
                error: 'All fields are required.'
            });
        }

        // Create customer object
        const customer = new Customer({
            firstName,
            lastName,
            username,
            email
        });

        // Hash password
        customer.setPassword(password);

        // Save customer to MongoDB
        await customer.save();

        // Registration successful
        return res.redirect('/login');

    } catch (err) {
        // Handle duplicate username/email
        if (err.code === 11000) {
            return res.status(409).render('register', {
                title: 'Travlr Getaways - Register',
                current_register: true,
                layout: 'layouts/layout',
                error: 'That username or email is already registered.'
            });
        }

        next(err);
    }
};

// Log in an existing customer
const login = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).render('login', {
                title: 'Travlr Getaways - Login',
                current_login: true,
                layout: 'layouts/layout',
                error: 'Username and password are required.'
            });
        }

        // Find customer by username
        const customer = await Customer.findOne({ username });

        // Verify password
        if (!customer || !customer.validPassword(password)) {
            return res.status(401).render('login', {
                title: 'Travlr Getaways - Login',
                current_login: true,
                layout: 'layouts/layout',
                error: 'Invalid username or password.'
            });
        }

        // Generate JWT
        const token = customer.generateJWT();

        // Store JWT in HTTP-only cookie
        res.cookie('customerToken', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000
        });

        // Redirect to customer profile
        return res.redirect('/profile');

    } catch (err) {
        next(err);
    }
};

// Verify customer auth
const requireLogin = (req, res, next) => {
    const token = req.cookies.customerToken;

    // Check token
    if (!token) {
        return res.redirect('/login');
    }

    try {
        // Verify JWT
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.customerID = decoded._id;

        next();
    } catch (err) {
        // Invalid token
        res.clearCookie('customerToken');
        return res.redirect('/login');
    }
};

const logout = (req, res) => {
    res.clearCookie('customerToken');
    return res.redirect('/login');
};

module.exports = {
    register,
    login,
    requireLogin,
    logout
};