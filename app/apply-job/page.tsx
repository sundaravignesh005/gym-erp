"use client";
import { useState } from "react";
import PageHero from "@/components/PageHero";
const selects: Record<string, string[]> = { "Post type": ["Teaching", "Administration", "Non-teaching"], Subject: ["English", "Mathematics", "Science", "Social Science", "Languages", "Other", "Not applicable"], Experience: ["Fresher", "1–3 years", "4–9 years", "10+ years"] };
export default function ApplyJob() {
  const [done, setDone] = useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = new FormData(e.currentTarget);
    const body = ["Name: " + values.get("name"), "Phone: " + values.get("phone"), "Email: " + values.get("email"), "City: " + values.get("city"), "Post type: " + values.get("post"), "Subject: " + values.get("subject"), "Experience: " + values.get("experience")].join("\n");
    window.location.href = `mailto:recruitment@srichaitanyaschool.net?subject=${encodeURIComponent("Career application - " + values.get("name"))}&body=${encodeURIComponent(body + "\n\nI will attach my resume to this email.")}`;
    setDone(true);
  }
  return (<><PageHero title="Apply for a Job" subtitle="Share your details and experience with our recruitment team." image="careers.png"/><div className="wrap apply-wrap"><form className="apply-form" onSubmit={submit}>
      <input className="field" name="name" required placeholder="Full name" aria-label="Full name" />
      <input className="field" name="phone" required type="tel" placeholder="Phone" aria-label="Phone" />
      <input className="field" name="email" required type="email" placeholder="Email address" aria-label="Email address" />
      <input className="field" name="city" required placeholder="City" aria-label="City" />
      {Object.entries(selects).map(([l, o]) => <select key={l} name={l === "Post type" ? "post" : l === "Experience" ? "experience" : "subject"} className="field" required aria-label={l} defaultValue=""><option value="" disabled>{l}</option>{o.map(x => <option key={x}>{x}</option>)}</select>)}
      <label className="resume-label">Resume (PDF or Word)<input className="field" type="file" accept=".pdf,.doc,.docx" /></label>
      <button className="red-button">Submit application <span>↗</span></button>
      {done && <p role="status">Your email app should open with the application details. Attach your resume before sending if it did not open automatically.</p>}
    </form></div></>);
}
