"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import { nav, school } from "@/components/site";

export default function SiteChrome({ children }: { children: ReactNode }) {
  const isCollege = usePathname().startsWith("/college");

  return <>
    {!isCollege && <Header />}
    <main>{children}</main>
    {isCollege ? <footer className="college-footer"><div className="wrap college-footer-grid"><div><a href="#college-home" className="college-footer-brand">ST MICHEAL <span>COLLEGE</span></a><p>Discover your direction. Build skills. Shape what comes next.</p><Link href="/" className="college-footer-switch">Visit the school website ↗</Link></div><div><h2>Explore</h2><a href="#college-about">About college</a><a href="#programmes">Programmes</a><a href="#opportunities">Research &amp; careers</a><a href="#experience">Student life</a></div><div><h2>Student links</h2><Link href="/admissions">Admissions</Link><Link href="/login">Student portal</Link><Link href="/contact">Contact</Link><a href="#campus">Campus</a></div><div><h2>Connect</h2><p>For current programme details and admission guidance, contact the college office.</p><Link className="college-footer-contact" href="/contact">Get in touch ↗</Link></div></div><div className="college-footer-bottom"><div className="wrap"><span>© {new Date().getFullYear()} {school.name}</span><span>College website</span></div></div></footer> : <footer className="site-footer">
      <div className="wrap footer-main"><div><Link href="/" className="footer-brand">{school.name}</Link><p>World-class curricula and contemporary teaching for every child.</p></div>
        <div><h2>Explore</h2><ul>{nav.slice(1, 8).map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div>
        <div><h2>More</h2><ul>{nav.slice(8).map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}<li><Link href="/uniforms">Uniforms</Link></li><li><Link href="/apply-job">Apply for a job</Link></li><li><Link href="/login">Login</Link></li><li><Link href="/college">College website</Link></li></ul></div>
        <div><h2>Get in touch</h2><p>St Micheal School<br />Plot No: 80, Sri Sai Plaza,<br />Ayyappa Society Main Road, Madhapur<br />Hyderabad, Telangana – 500081</p><p><a href="tel:+914044600600">{school.phone}</a></p></div>
        <div className="app-downloads"><h2>School Apps</h2><div><Image src="https://srichaitanyaapp.s3.ap-south-1.amazonaws.com/prod/SCS-Andriod-App-QR-Code.png" alt="QR code to download the St Micheal Android app" width={92} height={92} unoptimized/><span>Android App</span></div><div><Image src="https://cmstage.s3.ap-south-1.amazonaws.com/stage/assets/SCS-IOS-App-QR-Code.jpg" alt="QR code to download the St Micheal iOS app" width={92} height={92} unoptimized/><span>iOS App</span></div></div>
      </div><div className="footer-bottom"><div className="wrap"><span>© Copyright St Micheal Schools – {new Date().getFullYear()}</span><span><Link href="/terms">Terms &amp; Conditions</Link>　|　<Link href="/privacy">Privacy Policy</Link></span></div></div>
    </footer>}
  </>;
}
