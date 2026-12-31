"use client";
import { useState } from "react";
import { school } from "@/components/site";
import PageHero from "@/components/PageHero";
export default function Contact() {
  const [done, setDone] = useState(false);
  return (
    <><PageHero title="Contact Us" subtitle="We’re here to help with your questions."/><div className="wrap contact-layout">
      <div className="contact-info"><span className="eyebrow">Visit or call</span><h2>St Micheal School</h2><p>Plot No: 80, Sri Sai Plaza,<br/>Ayyappa Society Main Road,<br/>Ayyappa Society, Madhapur,<br/>Hyderabad, Telangana – 500081</p><p><strong>Phone</strong><br/><a href="tel:+914044600600">{school.phone}</a></p><p><strong>Admissions</strong><br/>Call the school office for campus-specific admission details.</p></div>
      <form className="contact-form" onSubmit={e => { e.preventDefault(); setDone(true); }}>
        <h2>Send us a message</h2>
        <input className="field" required aria-label="Your name" placeholder="Your name" />
        <input className="field" required type="email" aria-label="Email" placeholder="Email" />
        <input className="field" type="tel" aria-label="Phone number" placeholder="Phone number" />
        <select className="field" aria-label="How can we help?" defaultValue=""><option value="" disabled>How can we help?</option><option>Admissions</option><option>Careers</option><option>General enquiry</option></select>
        <textarea className="field" required aria-label="Message" placeholder="Message" rows={4} />
        <button className="red-button">Send message <span>↗</span></button>
        {done && <p role="status">Thanks for getting in touch. This preview form does not send messages yet; please call the school office.</p>}
      </form>
    </div></>
  );
}
