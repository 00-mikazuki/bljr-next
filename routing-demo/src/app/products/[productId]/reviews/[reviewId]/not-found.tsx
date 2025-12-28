"use client"; // this file uses a client component
import { usePathname } from "next/navigation";

// not found page for specific product review
export default function NotFound() {
  const pathname = usePathname();
  const productId = pathname.split("/")[2];
  const reviewId = pathname.split("/")[4];
  return (
    <div>
      <h2>Review {reviewId} Not Found for Product {productId}</h2>
    </div>
  );
}