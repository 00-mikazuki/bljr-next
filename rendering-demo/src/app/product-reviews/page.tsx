import { Suspense } from "react";

import { Product } from "@/components/product";
import { Reviews } from "@/components/reviews";

export default function ProductDetailPage() {
  return (
    <div>
      <h1>Product detail page</h1>
      <Suspense fallback={<p>Loading product details...</p>}>
        <Product />
      </Suspense>
      <Suspense fallback={<p>Loading reviews...</p>}>
        <Reviews />
      </Suspense>
    </div>
  );
}

/**
Suspense allows you to display a fallback component (like a loading indicator)
while waiting for some code to load or some data to be fetched. In this example,
we use Suspense to wrap the Product and Reviews components, each with its own
fallback UI. This way, the user sees a loading message for each section until
the respective component has finished loading.
 */
