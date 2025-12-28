export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

export default function ProductsPage({ params }: { params: { id: string } }) {
  const { id } = params;
  return (
    <h1>
      Product {id} details rendered at {new Date().toLocaleTimeString()}
    </h1>
  );
}

/**
Generating static rendering for dynamic routes, by implementing the generateStaticParams function. This function returns a list of parameter objects that define which dynamic routes should be pre-rendered at build time.
In this case, it pre-renders pages for products with IDs 1, 2, and 3.
If products beyond these IDs are accessed, those pre-rendered pages will be generated at request time.
If you want to restrict the application to only the specified static parameters and avoid generating pages for any other IDs, you can set the dynamicParams export to false. It will return a 404 error for any routes not defined in generateStaticParams.
 */
