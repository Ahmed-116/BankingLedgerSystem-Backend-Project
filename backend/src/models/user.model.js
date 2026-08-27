const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true  
    },
    email: {
        type: String,
        required: [true,"Email is required"],
        unique: [true,"Email already exists"],
        match: [/\S+@\S+\.\S+/, 'Please use a valid email address.'],
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true,"Password is required"],
        minlength: [6, 'Password must be at least 6 characters long.'],
        select: false // Exclude password from query results by default
    },
     systemUser: {
        type: Boolean,
        default: false,
        immutable: true ,// This field cannot be changed once set
        select: false // Exclude systemUser from query results by default
    }
   
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return 
    }
    const hash=await bcrypt.hash(this.password, 10);
    this.password=hash;
   
}
);
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
};
const userModel = mongoose.model('User', userSchema);
module.exports = userModel;