const mongoose = require('mongoose');

const tokenBlacklistSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true,"Token is required to be blacklist"],
        unique: [true,"Token is already blacklist"],
    },
    blacklistedAt: {
        type: Date,
        default: Date.now,
        immutable: true
    }
},{
    timestamps: true
});
tokenBlacklistSchema.index({ createdAt: 1 }, { expireAfterSeconds: 60*60*24*3  }); // Expire after 3 days

const blackListModel = mongoose.model('BlackList', tokenBlacklistSchema);
module.exports = blackListModel;
