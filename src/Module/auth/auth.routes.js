const express = require('express');

const {
    register,
    login,
    setPassword
} = require('./auth.controller');

const verifyToken =
    require('../../middleware/auth.middleware');

const router = express.Router();

router.post('/register', register);

router.post('/login', login);

router.post(
    '/set-password',
    verifyToken,
    setPassword
);

module.exports = router;