import Link from "next/link";

export default function PageHero({ title, subtitle, image = "students-life.png" }: { title: string; subtitle: string; image?: string }) {
  const src = `https://srichaitanyaapp.s3.ap-south-1.amazonaws.com/prod/assets/images/${image}`;
  return <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg,#141b3be8,#141b3b88 58%,#141b3b30),url(${src})` }}><div className="wrap"><span className="eyebrow">St Micheal Schools</span><h1>{title}</h1><p>{subtitle}</p><Link href="/admissions" className="red-button">Admission Enquiry <span>↗</span></Link></div></section>;
}
