const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const blackListModel = require('../models/blackList.model');

async function authMiddleware(req, res, next) {
    const token = req.cookies.token|| req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
     const isTokenBlacklisted = await blackListModel.findOne({ token });
    if (isTokenBlacklisted) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
}

async function authSystemUserMiddleware(req, res, next) {

    try {
    const token = req.cookies.token|| req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    const isTokenBlacklisted = await blackListModel.findOne({ token });
    if (isTokenBlacklisted) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
   

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.id).select('+systemUser');
    if(!user.systemUser){
        return res.status(401).json({ message: 'Unauthorized' });
    }
    req.user = user;
    next();
    }
    catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

}
module.exports ={ authMiddleware, authSystemUserMiddleware };