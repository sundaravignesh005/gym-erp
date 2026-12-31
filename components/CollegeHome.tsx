import Image from "next/image";
import Link from "next/link";

const assets = "https://srichaitanyaapp.s3.ap-south-1.amazonaws.com/prod/assets";
const programmes = [
  ["01", "Engineering & Technology", "Build strong technical foundations and learn to turn ideas into practical solutions."],
  ["02", "Computing & Emerging Fields", "Explore software, data and new technologies through a hands-on learning mindset."],
  ["03", "Business & Management", "Develop communication, decision-making and leadership for a changing workplace."],
  ["04", "Science & Applied Learning", "Ask better questions, learn through investigation and connect theory to the world around you."],
];
const experiences = [
  ["Learn by doing", "Projects, workshops and practical experiences connect classroom learning with real challenges.", "✳"],
  ["Find your community", "Clubs, cultural activities and sports make space for interests, friendship and belonging.", "↗"],
  ["Prepare for what’s next", "Build confidence, professional skills and a clearer direction for your next step.", "✦"],
];

export default function CollegeHome() {
  return <div className="college-site">
    <div className="college-kicker"><div className="wrap"><span>ST MICHEAL · HIGHER EDUCATION</span><span>Curiosity into capability <b>✳</b></span></div></div>
    <nav className="college-nav" aria-label="College sections"><div className="wrap"><Link className="college-nav-brand" href="/college">COLLEGE <span>↗</span></Link><a href="#college-about">About</a><a href="#programmes">Programmes</a><a href="#opportunities">Research &amp; careers</a><a href="#experience">Student life</a><a href="#campus">Campus</a><Link href="/login">Portal</Link><a className="college-nav-cta" href="#college-contact">Admissions</a><Link className="college-school-switch" href="/">School ↗</Link></div></nav>
    <div className="college-notice"><div className="wrap"><span>COLLEGE UPDATES</span><p>Need programme, admission or campus information? Connect with the college team.</p><Link href="/contact">Get guidance <b>↗</b></Link></div></div>
    <section className="college-hero" id="college-home">
      <Image src={`${assets}/images/students-life.png`} alt="Students learning and collaborating" fill priority unoptimized sizes="100vw" />
      <div className="college-hero-shade" />
      <div className="wrap college-hero-copy"><span className="college-tag">MAKE YOUR NEXT MOVE</span><h1>Big ideas.<br/><em>Real futures.</em></h1><p>Find your direction, build skills that matter and make college a launchpad for what comes next.</p><div className="college-hero-actions"><a className="college-button" href="#programmes">Explore programmes <span>↗</span></a><Link href="/contact" className="college-ghost">Talk to admissions</Link></div><div className="college-hero-note"><span>01 — LEARN</span><span>02 — MAKE</span><span>03 — GO FURTHER</span></div></div>
      <span className="college-stamp" aria-hidden="true">YOUR<br/>NEXT<br/>CHAPTER</span>
    </section>

    <section className="college-fastlinks" aria-label="College quick links"><div className="wrap">{[["01", "Admissions", "#college-contact"], ["02", "Programmes", "#programmes"], ["03", "Research & innovation", "#opportunities"], ["04", "Placements & careers", "#opportunities"], ["05", "Campus life", "#experience"], ["06", "Contact", "/contact"]].map(([n,label,href])=><a href={href} key={n}><span>{n}</span><b>{label}</b><i>↗</i></a>)}</div></section>

    <section className="college-intro wrap" id="college-about"><div><span className="college-label">A place to begin</span><h2>College is more than a course.<br/><em>It’s your space to grow.</em></h2></div><div><p>Choose a path that makes you curious. Learn from people who challenge you. Find the confidence to shape your own future.</p><a className="college-text-link" href="#experience">Discover the college experience <span>↗</span></a></div></section>

    <section className="college-programmes" id="programmes"><div className="wrap"><div className="college-section-head"><div><span className="college-label">Find your field</span><h2>Where could you go?</h2></div><p>Explore broad areas of study and connect with the college team to learn which programmes are available.</p></div><div className="college-programme-grid">{programmes.map(([number,title,copy],index)=><a href="#college-contact" className={`college-programme-card tone-${index+1}`} key={title}><span className="college-programme-number">{number} / STUDY</span><span className="college-programme-icon" aria-hidden="true">{["⌘","◈","↗","✳"][index]}</span><h3>{title}</h3><p>{copy}</p><b>Explore this field <span>↗</span></b></a>)}</div></div></section>

    <section className="college-experience" id="experience"><div className="wrap college-experience-grid"><div className="college-experience-image"><Image src={`${assets}/uploads/co-curricular-1708673958-137.jpg`} alt="Students working together on a creative project" fill unoptimized sizes="(max-width: 800px) 100vw, 48vw"/><span>LEARN IT. TRY IT. MAKE IT YOURS.</span></div><div className="college-experience-copy"><span className="college-label">Life in motion</span><h2>Make room for<br/><em>the whole you.</em></h2><p>Good college experiences make space for more than lectures. Explore, collaborate, create and discover what you care about.</p><div className="college-experience-list">{experiences.map(([title,copy,icon])=><article key={title}><span>{icon}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div><Link href="/student-life" className="college-text-link">See student life <span>↗</span></Link></div></div></section>

    <section className="college-campus" id="campus"><div className="wrap college-campus-inner"><div><span className="college-label">Built for possibility</span><h2>Spaces that get<br/>ideas moving.</h2><p>From places to focus to spaces to build together, the campus should help you make the most of every day.</p><Link href="/facilities" className="college-button">Explore facilities <span>↗</span></Link></div><div className="college-campus-photo"><Image src={`${assets}/uploads/history-1495541557-2.jpg`} alt="Students learning together on campus" fill unoptimized sizes="(max-width: 800px) 100vw, 52vw"/><span className="college-photo-caption">YOUR PEOPLE. YOUR PACE. YOUR PLACE.</span></div></div></section>

    <section className="college-opportunities" id="opportunities"><div className="wrap"><div className="college-section-head"><div><span className="college-label">Beyond the classroom</span><h2>Make knowledge<br/>go further.</h2></div><p>Build the habits that help you move from learning to doing, and from an idea to an impact.</p></div><div className="college-opportunity-grid"><article><span>01 / DISCOVER</span><h3>Research &amp; innovation</h3><p>Ask questions, experiment with ideas and learn to approach challenges with curiosity.</p><Link href="/academics">Explore learning ↗</Link></article><article><span>02 / CONNECT</span><h3>Industry exposure</h3><p>Develop practical awareness through projects, workshops and opportunities to engage with the world of work.</p><Link href="/student-life">Explore experiences ↗</Link></article><article><span>03 / PREPARE</span><h3>Career readiness</h3><p>Strengthen communication, collaboration and problem-solving as you plan your next step.</p><Link href="/careers">Career information ↗</Link></article></div></div></section>

    <section className="college-contact" id="college-contact"><div className="wrap college-contact-inner"><div><span className="college-label">Your next chapter starts here</span><h2>Ready to explore<br/>what’s possible?</h2><p>Ask about programme options, campus visits and the admissions process.</p></div><div className="college-contact-actions"><Link href="/admissions" className="college-button">Admissions information <span>↗</span></Link><Link href="/contact" className="college-contact-link">Contact the college team ↗</Link><Link href="/login" className="college-contact-link">Student portal login ↗</Link></div><span className="college-contact-mark" aria-hidden="true">GO<br/>MAKE<br/>IT.</span></div></section>
  </div>;
}
