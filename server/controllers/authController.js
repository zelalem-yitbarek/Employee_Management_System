import jwt from 'jsonwebtoken'
import User from "../Models/Users.js"
import bcrypt from 'bcrypt'

const login = async (req, res) => {
    try {
        const { phone, password } = req.body;

        // 1. Check if user exists
        const user = await User.findOne({ phone });
        if (!user) {
            return res.status(400).json({
                success: false,
                error: "User Not Found"
            });
        }

        // 2. Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                error: "Wrong Password"
            });
        }

        // 3. Create token
        const token = jwt.sign(
            { _id: user._id, role: user.role },
            process.env.JWT_key,
            { expiresIn: "10d" }
        );

        // 4. Success response
        return res.status(200).json({
            success: true,
            token,
            user: {
                _id: user._id,
                name: user.name,
                role: user.role
            }
        });

    } catch (error) {
        console.log("Login Error:", error.message);
        return res.status(500).json({
            success: false,
            error: "Server Error"
        });
    }
};

export { login }
