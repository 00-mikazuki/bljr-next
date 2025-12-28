export const dynamic = "force-static"; // Ensure the route is statically generated, the response is cached (when application is built) and served on subsequent requests

export async function GET() {
  const categories = [
    { id: 1, name: "Technology" },
    { id: 2, name: "Health" },
    { id: 3, name: "Finance" },
  ];
  return Response.json(categories);
}
