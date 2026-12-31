import Image from "next/image";
import Link from "next/link";

const milestones = [
  { year: "1986", title: "Foundation", description: "Institution established with a vision for engineering excellence" },
  { year: "1995", title: "Autonomous Status", description: "Granted autonomous status by UGC, enabling curriculum innovation" },
  { year: "2005", title: "NAAC A Grade", description: "Received NAAC A Grade accreditation for quality education" },
  { year: "2010", title: "NBA Accreditation", description: "All UG programs accredited by NBA" },
  { year: "2015", title: "Research Excellence", description: "Established advanced research centers in AI, IoT, and Robotics" },
  { year: "2020", title: "NAAC A+ Grade", description: "Upgraded to NAAC A+ with 3.5 CGPA" },
  { year: "2024", title: "Top Rankings", description: "Rated AAA by Career360, among India's best engineering institutes" },
];

const values = [
  {
    icon: "🎯",
    title: "Excellence",
    description: "Commitment to the highest standards in teaching, research, and student development."
  },
  {
    icon: "💡",
    title: "Innovation",
    description: "Fostering creativity and innovative thinking in academics and research."
  },
  {
    icon: "🤝",
    title: "Integrity",
    description: "Upholding ethical values and transparency in all our activities."
  },
  {
    icon: "🌍",
    title: "Social Responsibility",
    description: "Contributing to society through education, research, and community service."
  },
  {
    icon: "👥",
    title: "Inclusivity",
    description: "Creating an inclusive environment that respects diversity and equality."
  },
  {
    icon: "📈",
    title: "Continuous Growth",
    description: "Encouraging lifelong learning and professional development."
  }
];

export default function About() {
  return <>
    <section className="page-hero" style={{
      backgroundImage: `linear-gradient(90deg,#10243de8,#10243d88),url(https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=80)`
    }}>
      <div className="wrap">
        <span className="eyebrow">About Us</span>
        <h1>Shaping Future Engineers</h1>
        <p>Building knowledge, innovation, and character for tomorrow's technological leaders.</p>
      </div>
    </section>

    <section className="wrap about-story">
      <div>
        <span className="eyebrow">Our Journey</span>
        <h2>Excellence in Engineering Education</h2>
        <p>Established in 1986, we have emerged as one of India's leading engineering institutions, dedicated to providing world-class education and fostering innovation. Our institution combines rigorous academics with hands-on learning, research opportunities, and industry partnerships.</p>
        <p>Over the decades, we have evolved from a small engineering college to a premier institution with state-of-the-art infrastructure, accomplished faculty, and strong industry connections. We have successfully placed thousands of students in leading companies and research organizations worldwide.</p>
        <p>Our commitment to academic excellence, research, and holistic development has earned us numerous accolades including NAAC A+ accreditation, NBA approval, and top rankings in national surveys.</p>
        <Link className="text-link" href="/academics">Explore Academic Programs <span>→</span></Link>
      </div>
      <div className="about-photo">
        <Image 
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80" 
          alt="Campus" 
          fill 
          unoptimized 
          sizes="(max-width: 768px) 100vw, 45vw" 
        />
      </div>
    </section>

    <section style={{padding: '85px 0', background: '#f9fafb'}}>
      <div className="wrap">
        <div className="section-heading center">
          <span className="eyebrow">Our Journey</span>
          <h2>Milestones of Excellence</h2>
        </div>
        <div className="timeline">
          {milestones.map((milestone, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-year">{milestone.year}</div>
              <div className="timeline-content">
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="vision-row" id="mission">
      <div className="wrap vision-inner">
        <div className="vision-photo">
          <Image 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80" 
            alt="Vision" 
            fill 
            unoptimized 
            sizes="(max-width: 768px) 100vw, 45vw" 
          />
        </div>
        <article>
          <span className="eyebrow">Our Vision</span>
          <h2>Leading Innovation in Engineering Education</h2>
          <p>To be recognized as a premier institution that nurtures innovative engineers and technologists who contribute to societal development and global technological advancement.</p>
          <div style={{marginTop: '28px'}}>
            <span className="eyebrow">Our Mission</span>
            <h3 style={{margin: '12px 0 14px', fontSize: '22px', color: '#17213c'}}>Empowering Future Leaders</h3>
            <ul style={{margin: 0, paddingLeft: '20px', fontSize: '15px', lineHeight: '1.85', color: '#5d6873'}}>
              <li>Provide quality education with industry-relevant curriculum</li>
              <li>Foster research and innovation in emerging technologies</li>
              <li>Develop industry-ready professionals with strong ethical values</li>
              <li>Create partnerships with leading organizations for mutual growth</li>
              <li>Contribute to society through knowledge creation and dissemination</li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section style={{padding: '85px 0', background: '#fff'}}>
      <div className="wrap">
        <div className="section-heading center">
          <span className="eyebrow">Our Values</span>
          <h2>What We Stand For</h2>
        </div>
        <div className="features-grid" style={{marginTop: '48px'}}>
          {values.map((value, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="wrap about-story" id="management">
      <div>
        <span className="eyebrow">Leadership</span>
        <h2>Visionary Management</h2>
        <p>Our institution is guided by a team of visionary leaders who bring together decades of academic and industry experience. The management's commitment to excellence and innovation has established us as a benchmark in engineering education.</p>
        <p>Under their leadership, we have implemented cutting-edge infrastructure, attracted world-class faculty, established strong industry partnerships, and created an environment where students can thrive academically and personally.</p>
        <p>The management continues to invest in research facilities, technology upgrades, and faculty development to ensure we remain at the forefront of engineering education in India.</p>
      </div>
      <div className="about-photo">
        <Image 
          src="https://images.unsplash.com/photo-1560439514-4e9645039924?w=1200&q=80" 
          alt="Leadership" 
          fill 
          unoptimized 
          sizes="(max-width: 768px) 100vw, 45vw" 
        />
      </div>
    </section>

    <section style={{padding: '85px 0', background: 'linear-gradient(135deg,#10243d 0%,#1a3558 100%)', color: '#fff'}}>
      <div className="wrap" style={{textAlign: 'center'}}>
        <span className="eyebrow" style={{color: '#ffd05a'}}>Join Us</span>
        <h2 style={{margin: '18px auto', maxWidth: '720px', color: '#fff', fontSize: 'clamp(32px,4.5vw,52px)'}}>
          Be Part of Our Legacy
        </h2>
        <p style={{maxWidth: '680px', margin: '0 auto 32px', fontSize: '16px', lineHeight: '1.75', opacity: '.92'}}>
          Join thousands of successful alumni who have built remarkable careers after graduating from our institution. Your journey to excellence starts here.
        </p>
        <Link href="/admissions" className="red-button">
          Apply for Admission <span>↗</span>
        </Link>
      </div>
    </section>
  </>;
}
