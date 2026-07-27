"use server"

import { cookies } from "next/headers";

export const getPremiumNews = async ({search}:{search?:{[key: string] : string | string[]}}) => {

    const searchTerm = `${search?.searchTerm ? `searchTerm=${search.searchTerm}` : ""}`;
    const cookieStore = await cookies();
    
    const accessToken = cookieStore.get("accessToken")?.value;
    if(!accessToken){
        return {
            success: false,
            message: "User not logged in"
        }
    }

    const res = await fetch(`${process.env.BACKEND_API_URL}/api/premium?searchTerm=${searchTerm}`, {
        headers: {
            Authorization: `${accessToken}`
        },
        cache: 'force-cache',
        next: { 
            revalidate: 60 * 60 * 24,
            tags: ['premium-news'] 
        }
    });

    const result = await res.json();
    console.log("result", result);
    return result;
}