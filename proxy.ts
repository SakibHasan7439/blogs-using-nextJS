import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'
import jwt, { JwtPayload } from "jsonwebtoken";
 
const AUTH_ROUTES = ["/login", "/register"];
const PUBLIC_ROUTES = ["/", "/news"];

export function proxy(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    const accessToken = request.cookies.get("accessToken")?.value;
    const decodedToken = accessToken ? jwt.decode(accessToken) as JwtPayload : null;

    let userRole = null;

    if(decodedToken) {
        userRole = decodedToken.role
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

    return NextResponse.next();
}
 
export const config = {
   matcher: [
    '/((?!api|_next/static|favicon.ico|_next/image|.*\\.png$).*)',
  ],
}