
import User from '../models/User.js';
import { createAndSendOTP } from '../services/verification.service.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.validatedBody;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'An account with this email already exists.'
            });
        }

        const user = await User.create({
            name,
            email,
            password
        });

        try {
            await createAndSendOTP(user);

        } catch (emailError) {
            console.error('OTP email delivery failed:', emailError.message);

            return res.status(503).json({
                success: false,
                accountCreated: true,
                message: 'Your account was created, but the verification email could not be sent. Please try resending the OTP.'
            });
        }

        return res.status(201).json({
            success: true,
            message: 'Account created! Please check your email for the verification OTP.',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                isVerified: user.isVerified
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'An account with this email already exists.'
            });
        }

        next(error);
    }
};


export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.validatedBody;

        // Find user and explicitly include password hash
        const user = await User.findOne({ email })
            .select('+password');

        if (!user || !user.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        // Check email verification
        if (!user.isVerified) {
            return res.status(403).json({
                success: false,
                message: 'Please verify your email before logging in.',
                code: 'EMAIL_NOT_VERIFIED'
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        // Store token in HTTP-only cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000,
            path: '/'
        });

        return res.status(200).json({
            success: true,
            message: 'Login successful!',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                isVerified: user.isVerified
            }
        });

    } catch (error) {
        next(error);
    }
};


export const logoutUser = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    return res.status(200).json({
        success: true,
        message: 'Logged out successfully.'
    });
};

