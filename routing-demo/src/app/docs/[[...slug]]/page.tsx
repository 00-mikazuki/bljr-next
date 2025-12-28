export default async function Docs({params}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  if (slug?.length === 2) {
    return <h1>Docs page for {slug[0]} and concept {slug[1]}</h1>;
  } else if (slug?.length === 1) {
    return <h1>Docs page for {slug[0]}</h1>;
  }
  return <h1>Docs home page</h1>;
}

// [...slug] indicates that this is a catch-all route
// It can match /docs/topic, /docs/topic/concept, etc.
// [[...slug]] would indicate an optional catch-all route
// It can match /docs, /docs/topic, /docs/topic/concept, etc.