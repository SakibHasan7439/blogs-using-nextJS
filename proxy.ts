import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'
import { JwtPayload } from "jsonwebtoken";
import { jwtUtils } from './utils/jwt';
import { cookies } from 'next/headers';
import { getRefreshToken } from './service/refresh-token';
import { getSubscriptionStatus } from './app/(publicGroup)/_actions/getSubscriptionStatus';
 
const AUTH_ROUTES = ["/login", "/register"];
const PUBLIC_ROUTES = ["/", "/news"];

export async function proxy(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const cookieStore = await cookies();

    let accessToken = request.cookies.get("accessToken")?.value;
    const refreshToken = request.cookies.get("refreshToken")?.value;

    let decodedAccessToken = accessToken ? jwtUtils.verifiedToken(accessToken, process.env.JWT_ACCESS_SECRET as string) : null;
    const decodedRefreshToken = refreshToken ? jwtUtils.verifiedToken(refreshToken, process.env.JWT_REFRESH_SECRET as string) : null;

    if(!decodedAccessToken?.success && decodedRefreshToken?.success){
        const result = await getRefreshToken();

        if(result.success){
            console.log("result >>",result);
            const newAccessToken = result.data.accessToken;

            cookieStore.set("accessToken", newAccessToken, {
                httpOnly: true,
                maxAge: 60 * 60 * 24,
                sameSite: "lax"
            })

            accessToken = newAccessToken;
            decodedAccessToken = jwtUtils.verifiedToken(accessToken!, process.env.JWT_ACCESS_EXPIRES_IN as string)
        }
    }

    let userRole = null;

    if(!decodedAccessToken?.success){
        cookieStore.delete("accessToken");
        // return NextResponse.redirect(new URL("/login", request.url));
    }

    if(decodedAccessToken?.success && decodedAccessToken.data) {
        userRole = (decodedAccessToken.data as JwtPayload).role
    }

    // auth route
    if(accessToken && AUTH_ROUTES.includes(pathname)){
        switch (userRole) {
        case "ADMIN":
            return NextResponse.redirect(new URL("/admin-dashboard", request.url))
            break;
        case "AUTHOR":
            return NextResponse.redirect(new URL("/author-dashboard", request.url))
            break;
        case "USER":
            return NextResponse.redirect(new URL("/dashboard", request.url))
            break;
        default:
            break;
        }
    }

    const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname === route || pathname.startsWith(route + "/"));

    const isAuthRoute = AUTH_ROUTES.some((route) => route === pathname || pathname.startsWith(route + "/"));
    
    // authenticated page protected 
    if(!accessToken && !isPublicRoute && !isAuthRoute){
        return NextResponse.redirect(new URL("/login", request.url))
    }

    // authorized page protection
    if(pathname.startsWith("/dashboard") && userRole !== "USER"){
        return NextResponse.redirect(new URL("/not-found", request.url))

    }else if(pathname.startsWith("/admin-dashboard") && userRole !== "ADMIN"){
        return NextResponse.redirect(new URL("/not-found", request.url))

    }else if(pathname.startsWith("/author-dashboard") && userRole !== "AUTHOR"){
        return NextResponse.redirect(new URL("/not-found", request.url))
    }

    if(pathname === "/premium"){
        const subscriptionStatus = await getSubscriptionStatus();

        const isActive = Boolean(
            subscriptionStatus?.success && subscriptionStatus.data?.isSubscribed,
        )

        if(!isActive){
            return NextResponse.redirect(new URL("/payment", request.url))
        }
    }

    return NextResponse.next();
}
 
export const config = {
   matcher: [
    '/((?!api|_next/static|favicon.ico|_next/image|.*\\.png$).*)',
  ],
}