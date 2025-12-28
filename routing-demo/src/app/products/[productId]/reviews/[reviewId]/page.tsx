import { notFound, redirect } from "next/navigation";

function getRandomInt(count: number) {
  return Math.floor(Math.random() * count);
}

export default async function ProductReview({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  const random = getRandomInt(2);
  if (random === 1) {
    throw new Error("Random error occurred!");
  }
  const { productId, reviewId } = await params;
  if (parseInt(reviewId) > 1000) {
    // manually trigger a 404 page
    // notFound();

    // redirect to another page
    redirect(`/products/${productId}`);
  }
  return (
    <h1>
      Review {reviewId} for Product {productId}
    </h1>
  );
}
