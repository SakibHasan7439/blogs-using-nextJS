"use server"

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt, { JwtPayload } from "jsonwebtoken";

type LoginState = {
    success : true,
    statusCode : number,
    message : string,
    data : {
        accessToken : string,
        refreshToken : string,
    }
}

export const LoginAction = async(previousState : LoginState, formData: FormData) => {
    console.log("formData: ", formData);
    const email = formData.get("email");
    const password = formData.get("password");

    const requestPayload = {
        email,
        password
    }

    const res = await fetch(
        `${process.env.BACKEND_API_URL}/api/auth/login`, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(requestPayload)
        }
    );

    const result = await res.json();
    console.log(result);
    
    if(result.success){
        const cookieStore = await cookies();
        cookieStore.set("accessToken", result.data.accessToken, {
            httpOnly: true,
            maxAge: 60 * 60 * 24,
            sameSite: "lax"
        });    
        cookieStore.set("refreshToken", result.data.refreshToken, {
            httpOnly: true,
            maxAge: 60 * 60 * 24 * 7,
            sameSite: "lax"
        });    

        const decodedToken = jwt.decode(result.data.accessToken) as JwtPayload;
        switch (decodedToken.role) {
            case "ADMIN":
                redirect("/admin-dashboard")
                break;
            case "AUTHOR":
                redirect("/author-dashboard")
                break;
            case "USER":
                redirect("/dashboard")
                break;
            default:
                break;
        }
 
        // redirect("/dashboard", "replace");
    }

    return result;
}