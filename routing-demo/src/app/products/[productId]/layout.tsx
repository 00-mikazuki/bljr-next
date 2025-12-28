function getRandomInt(count: number) {
  return Math.floor(Math.random() * count);
}

export default function ProductDetailsLayout({
  children
}: {
  children: React.ReactNode
}) {
  const random = getRandomInt(2);
  if (random === 1) {
    throw new Error("Random error occurred!");
  }
  return <>
    {children}
    <h2>Featured products</h2>
  </>
}

/**
 * error.tsx cant catch error from layout because of component hierarchy
 */