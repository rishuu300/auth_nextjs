import nodemailer from "nodemailer";
import User from "@/models/userModel";
import bcryptjs from "bcryptjs";

export const sendEmial = async({email, emailType, userId}: any) => {
    try {
        const hashedToken = await bcryptjs.hash(userId.toString(), 10)

        if (emailType === "VERIFY"){
            await User.findByIdAndUpdate(userId, 
                {
                    verifyToken: hashedToken,
                    verifyTokenExpiry: Date.now() + 3600000
                }
            )
        } else if (emailType === "RESET") {
            await User.findByIdAndUpdate(userId, 
                {
                    forgotPasswordToken: hashedToken,
                    forgotPasswordTokenExpiry: Date.now() + 3600000
                }
            )
        }

        var transport = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });

        const url =
            emailType === "VERIFY"
                ? `${process.env.DOMAIN}/verifyemail?token=${hashedToken}`
                : `${process.env.DOMAIN}/resetpassword?token=${hashedToken}`;
        
        const mailOptions = {
            from: "rishuu300@gmail.com",
            to: email,
            subject:
                emailType === "VERIFY"
                    ? "Verify your email"
                    : "Reset your password",
            html: `
                <h2>${emailType === "VERIFY"
                    ? "Verify your email"
                    : "Reset your password"}</h2>

                <p>Click the link below:</p>

                <a href="${url}">Click here</a>

                <p>Or copy this link:</p>
                <p>${url}</p>

                <p>This link expires in 1 hour.</p>
            `
        };

        const mailResponse = await transport.sendMail(mailOptions)

        return mailResponse;
    } catch (error:any) {
        console.error("Email sending error:", error);

        throw new Error("Failed to send email");
    }
}