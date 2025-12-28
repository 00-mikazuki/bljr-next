export default async function ProductReviewList({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  return (
    <>
    <h1>List of Reviews for Product {productId}</h1>
    <h2>Review 1 for Product {productId}</h2>
    <h2>Review 2 for Product {productId}</h2>
    <h2>Review 3 for Product {productId}</h2>
    </>
  );
}