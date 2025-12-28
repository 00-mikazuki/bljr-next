export const dynamic = "force-static"; // Ensure the route is statically generated, the response is cached (when application is built) and served on subsequent requests
export const revalidate = 60; // Revalidate the cached response every 60 seconds
// caching only works for GET requests
// if using dynamic functions like headers, cookies, etc, the route will be treated as dynamic and won't be cached

export async function GET() {
  return Response.json({
    time: new Date().toLocaleTimeString(),
  });
}
