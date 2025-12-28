import { NextResponse, NextRequest } from "next/server";

// Simple redirect example
// export function middleware(request: NextRequest) {
//   return NextResponse.redirect(new URL("/", request.url));
// }

// export const config = {
//   // matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
//   matcher: ["/profile"],
// };

// Rewrite example
// export function middleware(request: NextRequest) {
//   if (request.nextUrl.pathname.startsWith("/profile")) {
//     // return NextResponse.redirect(new URL("/", request.nextUrl));
//     return NextResponse.rewrite(new URL("/", request.nextUrl)); // keep URL the same but show homepage content
//   }
// }

// Setting cookies and headers example
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const themePreference = request.cookies.get("theme");

  if (!themePreference) {
    response.cookies.set("theme", "light");
  }

  response.headers.set("Custom-Header", "my-custom-value");

  return response;
}
