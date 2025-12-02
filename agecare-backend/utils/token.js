const jwt = require('jsonwebtoken');

const createAccessToken = (user) => {
    return jwt.sign({ user }, process.env.JWT_SECRET, {
        expiresIn: 24 * 60 * 60, 
    });
};

const createRefreshToken = (user) => {
    return jwt.sign({ user }, process.env.JWT_SECRET, {
        expiresIn: 2 * 24 * 60 * 60, 
    });
};

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Unauthorized. Token not provided.' });
    }

    const token = authHeader.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(401).json({ message: 'Token not verified.' });
        }

        req.body.user = user;
        next(); 
    });
};


module.exports = {
    createAccessToken,
    createRefreshToken,
    verifyToken,
};
