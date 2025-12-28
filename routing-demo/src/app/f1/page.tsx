import Link from "next/link";


export default function F1() {
  return (
    <>
      <h1>F1 Page</h1>
      <div>
        <Link href="/f1/f2">F2</Link>
        <Link href="/f3">F3</Link>
      </div>
    
    </>
  )
}

/*
Intercepting routes:
- /f1/(.)f2  -> intercepts /f1/f2
- /f1/(..)f3 -> intercepts /f3
when navigating to /f1/f2 from link above, the (.)f2 page will be shown but when navigating directly to /f1/f2 in the browser address bar, the normal f2 page will be shown.
similarly, when navigating to /f3 from link above, the (..)f3 page will be shown but when navigating directly to /f3 in the browser address bar, the normal f3 page will be shown.
*/