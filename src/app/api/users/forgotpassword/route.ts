import { connect } from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { sendEmial } from "@/helpers/mailer";

connect()

export async function POST(request: NextRequest){
    try {
        const {email} = await request.json();
    
        const user = await User.findOne({email});
    
        if (!user){
            return NextResponse.json({message: "User not found."});
        }
    
        console.log("User ID:", user._id);
        
        await sendEmial({
            email: user.email,
            emailType: "RESET",
            userId: user._id,
        });
    
        return NextResponse.json({
            message: "Reset link has been sent"
        })
    } catch (error: any) {
        console.error("Forgot password API errorP:", error);

        return NextResponse.json(
            {
                message: "Something went wrong. Please try again."
            },
            {status: 500}
        )
    }
}