// error component to handle errors in the review page

"use client"; // Error boundaries have to be Client Components

import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function ErrorBoundary({ 
  error, reset 
}: { 
  error: Error 
  reset: () => void // function to re-try rendering the segment
}) {
  const router = useRouter();
  const reload = () => {
    // Optionally, you can use startTransition to mark this update as non-urgent
    startTransition(() => { // startTransition is function to wrap state updates that can be deferred 
      router.refresh(); // refresh the current route
      reset();
    });
  }
  return (
    <div>
      <p>{error.message}</p>
      <button onClick={reload}>Try again</button>
    </div>
  );
}

/* 
- Errors always bubble up to find the closest parent error boundary
- error.tsx file handles errors from its own folder and all nested child segments below it
*/
