import 'dotenv/config';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,

    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    },

    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000
});

export const sendVerificationEmail = async (email, otp) => {
    try {
        const info = await transporter.sendMail({
            from: `"UserHub" <${process.env.SMTP_USER}>`,
            to: email,
            subject: 'Verify your UserHub account',

            text: `Your UserHub verification code is ${otp}. It expires in 5 minutes.`,

            html: `
                <div style="font-family:Arial,sans-serif;max-width:500px;margin:auto;padding:30px;background:#f8f9fc;border-radius:12px;">
                    <h2 style="color:#4338ca;">Welcome to UserHub!</h2>
                    <p>Thank you for creating an account.</p>
                    <p>Your verification code is:</p>
                    <h1 style="letter-spacing:10px;color:#4338ca;">${otp}</h1>
                    <p>This code expires in 5 minutes.</p>
                    <p>Team UserHub</p>
                </div>
            `
        });

       console.log('Sender:', process.env.SMTP_USER);
console.log('Recipient:', info.accepted);
console.log('Rejected:', info.rejected);
console.log('Message ID:', info.messageId);

        console.log('OTP email sent successfully:', info.messageId);

        return info;

    } catch (error) {
        console.error('SMTP EMAIL ERROR:', {
            message: error.message,
            code: error.code,
            command: error.command,
            response: error.response
        });

        throw error;
    }
};

export const verifyEmailConnection = async () => {
    try {
        await transporter.verify();
        console.log('SMTP connection successful!');
    } catch (error) {
        console.error('SMTP CONNECTION ERROR:', {
            message: error.message,
            code: error.code,
            command: error.command,
            response: error.response
        });
    }
};

export const sendPasswordResetEmail = async (email, resetUrl) => {
  try {
    const info = await transporter.sendMail({
      from: `"UserHub" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Reset your UserHub password',

      text: `
        You requested a password reset for your UserHub account.

        Click the link below to reset your password:
        ${resetUrl}

        This link expires in 15 minutes.

        If you did not request this, please ignore this email.
      `,

      html: `
<div style="font-family: Arial, sans-serif; background: #f8fafc; padding: 35px;">
  <div style="max-width: 480px; margin: auto; background: white; padding: 30px; border-radius: 14px;">

    <h2 style="color: #4f46e5;">UserHub</h2>

    <h3>Password Reset Request</h3>

    <p>Hello,</p>

    <p>We received a request to reset the password associated with your UserHub account.</p>

    <a href="${resetUrl}"
       style="display: inline-block; background: #4f46e5; color: white; padding: 13px 25px; border-radius: 8px; text-decoration: none; font-weight: bold;">
       Reset My Password
    </a>

    <p style="margin-top: 25px; color: #64748b;">
      This link expires in 15 minutes.
    </p>

    <p style="color: #64748b;">
      If you didn't request this password reset, you can safely ignore this email.
    </p>

    <hr style="border: 0; border-top: 1px solid #e2e8f0;">

    <p style="font-size: 12px; color: #94a3b8;">
      © 2026 UserHub. All rights reserved.
    </p>

  </div>
</div>
`
    });

    
    console.log('Password reset email sent:', info.messageId);
    return info;

  } catch (error) {
    console.error('PASSWORD RESET EMAIL ERROR:', error.message);
    throw error;
  }
};

