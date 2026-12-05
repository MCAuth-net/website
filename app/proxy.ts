import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {

    if (!request.cookies.get('session') && request.nextUrl.pathname.startsWith('/dashboard')) {

        return NextResponse.redirect(new URL('/auth', request.url))

    }

    return NextResponse.next();

}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
    ],
}