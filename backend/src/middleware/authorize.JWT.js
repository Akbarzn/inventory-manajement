const jwt = require('jsonwebtoken');

const authorizeJWT = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: "Token not found" });
    }

    try {
        // Header dikirim frontend sebagai "Bearer <token>" (lihat plugins/axios.js).
        // jwt.verify harus menerima token-nya saja, bukan string "Bearer ..." utuh.
        const token = authHeader.startsWith('Bearer ')
            ? authHeader.split(' ')[1]
            : authHeader;
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decode.userId; 
        next();
    } catch (error) {
        console.log(error);
        return res.status(403).json({ message: "Invalid token or userId not found" });
    }
};

module.exports = authorizeJWT;
