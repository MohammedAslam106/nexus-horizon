import { cookies } from 'next/headers'
import { NextResponse, NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {

    const cookie = await cookies()

    const token = cookie.get('token')

    const hasToken = !!token

    const publicPaths = ['/login','/signup']

    if(hasToken && publicPaths.includes(request.nextUrl.pathname)){
        return NextResponse.redirect(new URL('/',request.nextUrl));
    }

    if(!hasToken && !publicPaths.includes(request.nextUrl.pathname)){
        return NextResponse.redirect(new URL('/login', request.url))
    }

}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico, sitemap.xml, robots.txt (metadata files)
         */
        '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
    ],
}