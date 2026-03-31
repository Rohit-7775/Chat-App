
// Middleware to protect routes
import User from "../models/User.js";

import jwt from "jsonwebtoken";

export const protectRoute = async (req, res, next) => {
    try {

        console.log("HEADERS:", req.headers);

        const token = req.headers.token;

        console.log("TOKEN:", token);

        if (!token) {
            return res.json({ success:false, message:"Token missing" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("DECODED:", decoded);

        // ✅ FIX HERE
        const user = await User.findById(decoded.id).select("-password");

        console.log("USER:", user);

        if (!user) {
            return res.json({ success:false, message:"User not found" });
        }

        req.user = user;

        next();

    } catch (error) {
        console.log("ERROR:", error.message);
        res.json({ success:false, message:error.message });
    }
};