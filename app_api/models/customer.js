const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const customerUserSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    username: {
        type: String,
        unique: true,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    hash: String,
    salt: String
});

// Method to set the password on this record
customerUserSchema.methods.setPassword = function(password) {
    this.salt = crypto.randomBytes(16).toString('hex');
        this.hash = crypto.pbkdf2Sync(password, this.salt, 1000, 64, 'sha512')
                                     .toString('hex');
};

// Method to compare entered password against stored hash
customerUserSchema.methods.validPassword = function(password) {
    var hash = crypto.pbkdf2Sync(password, this.salt, 1000, 64, 'sha512')
                                    .toString('hex');

        return this.hash === hash;
}

// Method to generate a JSON Web Token for the current record
customerUserSchema.methods.generateJWT = function() {

    return jwt.sign({
        // Payload for our JSON Web Token
        _id: this._id,
        email: this.email,
        firstName: this.firstName,
        lastName: this.lastName,
        username: this.username
    },

    process.env.JWT_SECRET,

    {
        expiresIn: '1h'

    });
};

const customerUser = mongoose.model('customerUsers', customerUserSchema);
module.exports = customerUser;