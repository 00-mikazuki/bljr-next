import { cookies } from "next/headers";

export default async function AboutPage() {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme");
  console.log(theme);
  console.log("Rendering About Page server component");
  return <h1>About Page {new Date().toLocaleTimeString()}</h1>;
}

/**
When this app built and run, if using static rendering (the default), date and time will be the same on both pages because they are rendered at build time.
If using dynamic rendering (by setting the route segment config to { dynamic: 'force-dynamic' }) or using dynamic function, date and time will be different on both pages because they are rendered on each request.
 */
