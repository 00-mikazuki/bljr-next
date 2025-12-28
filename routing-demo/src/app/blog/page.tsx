import { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    absolute: "Blog Page", // Specific title for this page
  }
}

export default async function Blog() {
  await new Promise((resolve) => setTimeout(resolve, 3000)) // Simulate a 3-second delay
  return <h1>Blog Page</h1>
}