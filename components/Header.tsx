"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, school } from "./site";
const main = nav.filter(([href]) => ["/about", "/pre-primary", "/primary", "/high-school", "/student-life", "/facilities", "/uniforms", "/gallery", "/achievements", "/careers"].includes(href));

export default function Header() {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const path = usePathname();
  return <header className="site-header">
    <div className="topline"><div className="wrap topline-inner"><span>Inspiring learners. Shaping futures.</span><div className="top-links"><a href=" " target="_blank" rel="noreferrer">Admission Enquiry ↗</a><Link href="/contact">Contact</Link><Link href="/login">Student &amp; Parent Login ↗</Link></div></div></div>
    <div className="wrap mainbar">
      <Link href="/" className="brand brand-logo-only" aria-label="College Home">
        <img src="https://www.widener.edu/themes/custom/widener/logo.svg" alt="College Logo" className="brand-logo" />
      </Link>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? "Close menu" : "Menu"}</button>
      <nav id="primary-navigation" aria-label="Main navigation" className={open ? "main-nav is-open" : "main-nav"}>{main.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)} className={path===href?"active":""} aria-current={path===href?"page":undefined}>{label}</Link>)}<button type="button" className="more-button" aria-expanded={more} onClick={()=>setMore(!more)}>More⌄</button>{more&&<div className="more-menu">{nav.filter(([href])=>["/academics", "/news", "/admissions", "/apply-job", "/contact"].includes(href)).map(([href,label])=><Link key={href} href={href} onClick={()=>{setMore(false);setOpen(false)}}>{label}</Link>)}<Link href="/login" onClick={()=>{setMore(false);setOpen(false)}}>Portal Login</Link></div>}</nav>
      <Link className="header-admissions" href="/admissions">Admissions <span>↗</span></Link>
    </div>
  </header>;
}
