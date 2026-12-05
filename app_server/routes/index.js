var express = require('express');
var router = express.Router();
const ctrlMain = require('../controllers/main');
const customerUser = require('../../app_api/models/customer');
const customerAuth = require('../controllers/customerAuth');

/* GET home page. */
router.get('/', ctrlMain.index);

/* GET home page but with Index */
router.get('/index', ctrlMain.index);

/* GET Meals page */
router.get('/meals', function(req, res, next) {
  res.render('meals', { title: 'Travlr Getaways - Meals', current_meals: true, layout: 'layouts/layout' });
});

/* GET Rooms page */
router.get('/rooms', function(req, res, next) {
  res.render('rooms', { title: 'Travlr Getaways - Rooms', current_rooms: true, layout: 'layouts/layout' });
});

/* GET News page */
router.get('/news', function(req, res, next) {
  res.render('news', { title: 'Travlr Getaways - News', current_news: true, layout: 'layouts/layout' });
});

/* GET About page */
router.get('/about', function(req, res, next) {
  res.render('about', { title: 'Travlr Getaways - About', current_about: true, layout: 'layouts/layout' });
});

/* GET Contact page */
router.get('/contact', function(req, res, next) {
  res.render('contact', { title: 'Travlr Getaways - Contact', current_contact: true, layout: 'layouts/layout' });
});

router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Travlr Getaways - Login Page', current_login: true, layout: 'layouts/layout'});
});

router.get('/register', function(req, res, next) {
  res.render('register', { title: 'Travlr Getaways - Register Page', current_register: true, layout: 'layouts/layout'});
});

router.get('/profile', customerAuth.requireLogin, async function(req, res, next) {
  try {
    const customer = await customerUser.findById(req.customerID);

    if (!customer) {
      res.clearCookie('customerToken');
      return res.redirect('/login');
    }

    // Render profile
    res.render('profile', { title: 'Travlr Getaways - Your Profile', current_profile: true, customerLoggedIn: true, username: customer.username, email: customer.email, firstName: customer.firstName, lastName: customer.lastName, layout: 'layouts/layout'}); 
    } catch (err) {
      next(err);
    }
});

module.exports = router;
