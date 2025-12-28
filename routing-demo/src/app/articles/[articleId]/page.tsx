// if using client components
// "use client";
// import { use } from "react";

import Link from "next/link";

export default async function NewsArticle({ params, searchParams }: {
  params: Promise<{ articleId: string }>;
  searchParams: Promise<{ lang?: "en" | "fr" | "es" }>;
}) {
  // const [resolvedParams, resolvedSearchParams] = await Promise.all([params, searchParams]);
  const { articleId } = await params;
  const { lang = "en" } = await searchParams;

  // if using client components (remove async from function declaration)
  // const { articleId } = use(params);
  // const { lang = "en" } = use(searchParams);

  return (
    <div>
      <h1>News article {articleId}</h1>
      <p>Reading in language {lang}</p>

      <div>
        <Link href={`/articles/${articleId}?lang=en`}>English</Link>
        <Link href={`/articles/${articleId}?lang=fr`}>French</Link>
        <Link href={`/articles/${articleId}?lang=es`}>Spanish</Link>
      </div>
    </div>
  )
}

// page.tsx has access to both params and searchParams
// params: /articles/[articleId]
// searchParams: ?lang=
// You can fetch data based on both params and searchParams

// while layout.tsx only has access to params
// layout.tsx cannot access searchParams
