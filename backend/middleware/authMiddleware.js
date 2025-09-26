const jwt = require("jsonwebtoken")

const authMiddleware = async(req, res, next) => {
    try {
        const token = req.headers.token || req.headers.authorization?.replace('Bearer ', '');
        
        if (!token) {
            return res.status(400).json({msg: "you are not authorized"});
        }

        const verifytoken = jwt.verify(token, process.env.JWT_SECRET_KEY);
        
        if (!verifytoken) {
            return res.status(400).json({msg: "you are not authorized"});
        }

        // Initialize req.body if it's undefined
        if (!req.body) {
            req.body = {};
        }
        
        req.body.personId = verifytoken.id;
        next();

    } catch(err) {
        res.status(500).json({msg: "something went wrong/ login", error: err.message});
    }
}

module.exports = authMiddleware;