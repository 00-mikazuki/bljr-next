import { type NextRequest } from "next/server";
import { headers, cookies } from "next/headers";

export async function GET(request: NextRequest) {
  // Get authorization header from request
  // const requestHeaders = new Headers(request.headers);
  const requestHeaders = await headers();
  console.log(requestHeaders.get("authorization"));

  // Get cookie from request
  const theme = request.cookies.get("theme");
  console.log("Theme cookie:", theme);

  // Set a cookie in the response
  const cookieStore = await cookies();
  cookieStore.set("visitedProfileApi", "true");

  // Get cookie
  console.log(cookieStore.get("visitedProfileApi"));

  // Has a cookie
  console.log(cookieStore.has("visitedProfileApi"));

  // Delete a cookie
  // cookieStore.delete("visitedProfileApi");

  return new Response("<h1>This is profile API route</h1>", {
    // Set the theme cookie
    headers: { "Content-Type": "text/html", "Set-Cookie": "theme=dark" },
  });
}
