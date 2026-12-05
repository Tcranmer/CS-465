const express = require('express');
const router = express.Router();

const customerAuth = require('../controllers/customerAuth');

// Registration submission
router.post('/register', customerAuth.register);

// Login submission
router.post('/login', customerAuth.login);

router.get('/logout', customerAuth.logout);

module.exports = router;