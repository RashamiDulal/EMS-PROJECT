import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("--- Login Attempt ---");
        console.log("Email from frontend:", email);

        const user = await User.findOne({ email });

        if (!user) {
            console.log("❌ Result: User not found in database");
            return res.status(404).json({ success: false, error: "User Not Found" });
        }

        // DEBUG: Check what is actually in the DB
        console.log("Password from frontend:", password);
        console.log("Password hash in DB:", user.password);

        const isMatch = await bcrypt.compare(password, user.password);
        console.log("Does Bcrypt match?:", isMatch);

        if (!isMatch) {
            console.log("❌ Result: Password mismatch (401)");
            return res.status(401).json({ success: false, error: "Invalid Credentials" });
        }

        const token = jwt.sign(
            { _id: user._id, role: user.role }, 
            process.env.JWT_KEY || "secret_key_123", 
            { expiresIn: "10d" }
        );

        console.log("✅ Result: Login Success (200)");
        res.status(200).json({
            success: true,
            token,
            user: { _id: user._id, name: user.name, role: user.role },
        });

    } catch (error) {
        console.error("❌ Backend Crash:", error.message);
        res.status(500).json({ success: false, error: error.message });
    }
};
const verify=(req,res)=>{
    return res.status(200).json({success:true,user:req.user})
}
export {login,verify};