"use client"
import Link from "next/link"
import { usePathname } from "next/navigation";
// import css
import "./styles.css";
import { useState } from "react";

const navLinks = [
  { name: "Register", href: "/register" },
  { name: "Login", href: "/login" },
  { name: "Forgot Password", href: "/forgot-password" },
]

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [input, setInput] = useState("");
  const pathname = usePathname();
  return (
    <div>
      <div>
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
      </div>
      {navLinks.map((link) => {
        const isActive = (pathname === link.href) || (pathname.startsWith(link.href) && link.href !== "/");
        return (
          <Link key={link.name} href={link.href} className={isActive ? "font-bold mr-4" : "text-blue-500 mr-4"}>
            {link.name}
          </Link>
        )
      })}
      {children}
    </div>
  )
}

// Template file for (auth) segment to wrap all auth-related pages
// Templates are similar to layouts in that they are also ui shared between multiple pages
/* 
whenever user navigates between routes sharing template, you get a completely fresh start
- new template component instance is mounted
- DOM elements are recreated
- state is cleared
- effects are re-synchronized
This is useful for auth flows where you want to reset state between different steps/pages
*/
// You can use both layout.tsx and template.tsx in the same segment if needed