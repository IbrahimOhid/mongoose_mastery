import express from "express";
import { User } from "../models/user.js";

export const router = express.Router();

router.post("/create-account", async (req, res) => {
    try {
        const user = await User.create(req.body);
        // const user = new User(req.body);
        // user.role = "admin"
        // await user.save()

        res.status(200).json({
            success: true,
            message: "Account Create Successfully",
            user
        })
    } catch (error) {
        res.status(404).json({
            success: false,
            message: "Account Creation Failed",
            error: error.message
        })
    }
});
