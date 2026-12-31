"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";

const stats = [
  { number: "18,700+", label: "Alumni Network" },
  { number: "95%", label: "Placement Rate" },
  { number: "275+", label: "Expert Faculty" },
  { number: "₹45 LPA", label: "Highest Package" },
];

const rankings = [
  {
    title: "NIRF 2025 Ranking",
    position: "33rd",
    category: "Engineering Category",
    description: "position in the Architecture and Planning category"
  },
  {
    title: "QS World University Rankings",
    position: "101-150",
    category: "Engineering Category",
    description: "rank band in the Engineering category"
  },
  {
    title: "Asia Rankings 2026",
    position: "1101-1200",
    category: "Asia Rank 2026",
    description: "rank band in Asia"
  }
];

const placementHighlights = [
  {
    label: "PLACEMENT CELL",
    title: "Placement Guidance",
    description: "The placement office shares recruitment notices and helps eligible students understand each application process."
  },
  {
    label: "PREPARATION",
    title: "Interview Preparation",
    description: "Students can build confidence through practice interviews, aptitude preparation and resume feedback."
  },
  {
    label: "CAREER ADVICE",
    title: "Career Guidance",
    description: "Faculty and placement staff help students consider roles that fit their strengths and interests."
  },
  {
    label: "EMPLOYER ENGAGEMENT",
    title: "Recruitment Visits",
    description: "The college coordinates with employers to arrange recruitment activities and information sessions."
  },
  {
    label: "WORK EXPERIENCE",
    title: "Internship Support",
    description: "Students receive guidance on finding internships and preparing for workplace experience."
  },
  {
    label: "SKILL DEVELOPMENT",
    title: "Workshops and Projects",
    description: "Practical projects and focused workshops help students strengthen job-related skills."
  }
];

const topRecruiters: { name: string; logo: string; backup?: string }[] = [
  { name: "Amazon", logo: "https://cdn.simpleicons.org/amazon/000000", backup: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/amazon.svg" },
  { name: "Microsoft", logo: "https://cdn.simpleicons.org/microsoft/5E5E5E", backup: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/microsoft.svg" },
  { name: "Google", logo: "https://cdn.simpleicons.org/google/4285F4" },
  { name: "Infosys", logo: "https://cdn.simpleicons.org/infosys/007CC3" },
  { name: "TCS", logo: "https://cdn.simpleicons.org/tcs/307FE2" },
  { name: "Wipro", logo: "https://cdn.simpleicons.org/wipro/7D2E8D" },
  { name: "Cognizant", logo: "https://cdn.simpleicons.org/cognizant/1A4CA1", backup: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/cognizant.svg" },
  { name: "Accenture", logo: "https://cdn.simpleicons.org/accenture/A100FF" },
  { name: "Capgemini", logo: "https://cdn.simpleicons.org/capgemini/0070AD", backup: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/capgemini.svg" },
  { name: "IBM", logo: "https://cdn.simpleicons.org/ibm/1261FE", backup: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/ibm.svg" },
  { name: "Oracle", logo: "https://cdn.simpleicons.org/oracle/F80000", backup: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/oracle.svg" },
  { name: "SAP", logo: "https://cdn.simpleicons.org/sap/0FA9E6" },
  { name: "Adobe", logo: "https://cdn.simpleicons.org/adobe/FF0000", backup: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/adobe.svg" },
  { name: "Deloitte", logo: "https://cdn.simpleicons.org/deloitte/86BC25", backup: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/deloitte.svg" },
  { name: "Caterpillar", logo: "https://cdn.simpleicons.org/caterpillar/FFCD11" }
];

const departments = [
  { 
    title: "Computer Science & Engineering", 
    intake: "240",
    description: "AI, ML, Data Science, Cloud Computing, Full Stack Development",
    icon: "💻"
  },
  { 
    title: "Information Technology", 
    intake: "180",
    description: "Cyber Security, Software Engineering, Web Technologies",
    icon: "🌐"
  },
  { 
    title: "Electronics & Communication", 
    intake: "180",
    description: "VLSI Design, Embedded Systems, IoT, 5G Technology",
    icon: "📡"
  },
  { 
    title: "Artificial Intelligence & Data Science", 
    intake: "120",
    description: "Deep Learning, Big Data, Neural Networks, Analytics",
    icon: "🤖"
  },
  { 
    title: "Electrical & Electronics", 
    intake: "60",
    description: "Power Systems, Smart Grid, Renewable Energy",
    icon: "⚡"
  },
  { 
    title: "Mechanical Engineering", 
    intake: "60",
    description: "Design, Manufacturing, Automation, Robotics",
    icon: "⚙️"
  }
];

const campusLocations = [
  { city: "Main Campus", location: "Anna University Campus, Chennai, Tamil Nadu" },
  { city: "City Center", location: "15 km from Chennai Airport, Well connected by Metro" },
  { city: "Nearby", location: "Close to IT Corridor, Tech Parks, Industrial Areas" }
];

const testimonials = [
  {
    name: "Vignesh R",
    year: "2019-2023",
    company: "HPE Aruba Networking",
    package: "₹18 LPA",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    quote: "The rigorous training, mock interviews, and industry exposure prepared me exceptionally well for the corporate world."
  },
  {
    name: "Aishwarya K",
    year: "2020-2024",
    company: "Caterpillar Inc.",
    package: "₹22 LPA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    quote: "The hands-on projects and industry collaborations gave me real-world experience that companies value."
  },
  {
    name: "Hrishikesan S",
    year: "2022-2026",
    company: "Amazon",
    package: "₹45 LPA",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    quote: "Leadership opportunities and technical clubs helped me build confidence and skills beyond academics."
  }
];

export default function Home() {
  const [showAdmission, setShowAdmission] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowAdmission(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return <>
    {/* Admissions Open Popup */}
    {showAdmission && (
      <div className="admission-popup-overlay" onClick={() => setShowAdmission(false)}>
        <div className="admission-popup" onClick={(e) => e.stopPropagation()}>
          <button className="popup-close" onClick={() => setShowAdmission(false)}>×</button>
          <div className="popup-content">
            <div className="popup-badge">🎓 ADMISSIONS OPEN 2025</div>
            <h2>Join Our Legacy of Excellence</h2>
            <p>Applications are now open for B.Tech & M.Tech programs. Limited seats available!</p>
            <div className="popup-features">
              <span>✓ NAAC A+ Accredited</span>
              <span>✓ NBA Approved</span>
              <span>✓ 95% Placement</span>
            </div>
            <Link href="/admissions" className="popup-button">
              Apply Now <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    )}

    <Hero />
    
    {/* Running News Ticker */}
    <section className="news-ticker">
      <div className="ticker-wrapper">
        <div className="ticker-content">
          <span className="ticker-label">📢 News Update</span>
          <span className="ticker-item">🎓 100% Placement in CSE & IT Departments</span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">💼 Top Companies: Amazon, Microsoft, Google, TCS, Infosys Recruiting</span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">🏆 ₹45 LPA Highest Package Offered This Year</span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">🔬 57 R&D Projects Worth ₹11.88 Crores Funded by AICTE, DST, DRDO, ISRO</span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">⭐ NAAC A+ Accredited | NBA Approved Programs</span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">🌟 Recognized as MSME Business Incubator</span>
          <span className="ticker-separator">•</span>
          {/* Duplicate for seamless loop */}
          <span className="ticker-item">🎓 100% Placement in CSE & IT Departments</span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">💼 Top Companies: Amazon, Microsoft, Google, TCS, Infosys Recruiting</span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">🏆 ₹45 LPA Highest Package Offered This Year</span>
          <span className="ticker-separator">•</span>
          <span className="ticker-item">🔬 57 R&D Projects Worth ₹11.88 Crores Funded</span>
          <span className="ticker-separator">•</span>
        </div>
      </div>
    </section>
    
    {/* Rankings Section - 3 Layers with Golden Badges */}
    <section className="rankings-section">
      <div className="rankings-wave-bg">
        <svg viewBox="0 0 1200 300" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,100 Q300,50 600,100 T1200,100 L1200,300 L0,300 Z" fill="rgba(201,32,43,0.05)"/>
          <path d="M0,150 Q300,100 600,150 T1200,150 L1200,300 L0,300 Z" fill="rgba(201,32,43,0.03)"/>
        </svg>
      </div>
      <div className="wrap">
        <div className="rankings-header">
          <h2>Recognized Excellence in Engineering Education</h2>
          <p>Ranked among India's top institutions by NIRF, QS World Rankings, and international accreditation bodies</p>
        </div>
        <div className="rankings-grid">
          {rankings.map((rank, idx) => (
            <div key={idx} className="ranking-badge">
              <div className="ranking-badge-inner">
                <div className="ranking-laurel left"></div>
                <div className="ranking-laurel right"></div>
                <div className="ranking-content">
                  <span className="ranking-title">{rank.title}</span>
                  <div className="ranking-position">
                    {rank.position}
                  </div>
                  <span className="ranking-category">{rank.description}</span>
                  <div className="ranking-stars">★★★★★</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Quick Stats */}
    <section className="quick-stats-banner">
      <div className="wrap">
        <div className="quick-stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="quick-stat-item">
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Campus Locations */}
    <section className="location-banner">
      <div className="wrap">
        <div className="location-grid">
          {campusLocations.map((loc, idx) => (
            <div key={idx} className="location-item">
              <span className="location-icon">📍</span>
              <div>
                <h4>{loc.city}</h4>
                <p>{loc.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Campus Video/Photos Slider */}
    <section className="campus-showcase">
      <div className="wrap">
        <div className="section-heading center">
          <span className="eyebrow">Campus Life</span>
          <h2>Experience Our Vibrant Campus</h2>
        </div>
        <div className="campus-slider">
          <div className="campus-slide">
            <Image 
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=80" 
              alt="Campus Building" 
              fill 
              unoptimized 
              sizes="100vw"
            />
            <div className="slide-caption">Main Academic Block</div>
          </div>
          <div className="campus-slide">
            <Image 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=80" 
              alt="Campus Ground" 
              fill 
              unoptimized 
              sizes="100vw"
            />
            <div className="slide-caption">Central Library & Green Campus</div>
          </div>
          <div className="campus-slide">
            <Image 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&q=80" 
              alt="Students" 
              fill 
              unoptimized 
              sizes="100vw"
            />
            <div className="slide-caption">Student Activities & Innovation</div>
          </div>
        </div>
      </div>
    </section>

    {/* Placement Excellence */}
    <section className="placement-excellence">
      <div className="wrap">
        <div className="section-heading center">
          <span className="eyebrow">Training &amp; Placement</span>
          <h2>Career Preparation and Placement Support</h2>
          <p>The Training and Placement Cell works with students as they prepare for recruitment, internships and their first steps after college.</p>
        </div>
        <div className="placement-grid">
          {placementHighlights.map((item, idx) => (
            <div key={idx} className="placement-card">
              <span className="placement-card-label">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Top Recruiters with Logos */}
    <section className="recruiters-showcase">
      <div className="wrap">
        <div className="section-heading center">
          <span className="eyebrow">Our Recruiters</span>
          <h2>Top Companies Hiring Our Students</h2>
        </div>
        <div className="recruiters-logo-grid">
          {topRecruiters.map((company, idx) => (
            <div key={idx} className="recruiter-logo-card">
              <div className="company-logo">
                <Image 
                  src={company.logo} 
                  alt={company.name}
                  width={80}
                  height={80}
                  unoptimized
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (company.backup && target.dataset.backupTried !== "true") {
                      target.dataset.backupTried = "true";
                      target.src = company.backup;
                      return;
                    }
                    target.style.display = 'none';
                    target.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <span className="company-fallback hidden">{company.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Introduction */}
    <section className="intro-grid wrap">
      <article>
        <span className="eyebrow">About Us</span>
        <h2 className="intro-title">Shaping Future Engineers Since 1996</h2>
        <p>We are an autonomous institution affiliated to Anna University, Chennai, and accredited by NAAC with A+ Grade. With over 28 years of excellence in engineering education, we have established ourselves as a premier institution producing industry-ready engineers.</p>
        <p>Our state-of-the-art infrastructure, experienced faculty, and strong industry partnerships ensure that students receive world-class education and are well-prepared for successful careers.</p>
        <Link className="text-link" href="/about">Learn More About Us <span>→</span></Link>
      </article>
      <div className="intro-photo">
        <Image 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80" 
          alt="Campus" 
          fill 
          unoptimized 
          sizes="(max-width: 768px) 100vw, 45vw" 
        />
      </div>
    </section>

    {/* Departments */}
    <section className="departments-compact">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Academic Programs</span>
            <h2>Undergraduate & Postgraduate Programs</h2>
          </div>
          <Link className="text-link" href="/academics">View All <span>→</span></Link>
        </div>
        <div className="departments-compact-grid">
          {departments.map((dept, idx) => (
            <Link href="/academics" key={idx} className="dept-compact-card">
              <div className="dept-icon">{dept.icon}</div>
              <h3>{dept.title}</h3>
              <p className="dept-intake">Intake: {dept.intake} seats</p>
              <p className="dept-desc">{dept.description}</p>
              <span className="dept-arrow">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Student Success Stories */}
    <section className="testimonials-section">
      <div className="wrap">
        <div className="section-heading center">
          <span className="eyebrow">Success Stories</span>
          <h2>Hear From Our Placed Students</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((test, idx) => (
            <div key={idx} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  <Image src={test.image} alt={test.name} fill unoptimized />
                </div>
                <div className="testimonial-info">
                  <h4>{test.name}</h4>
                  <p className="testimonial-year">{test.year}</p>
                  <p className="testimonial-company">{test.company}</p>
                  <span className="testimonial-package">{test.package}</span>
                </div>
              </div>
              <blockquote>"{test.quote}"</blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Quick Links */}
    <section className="news-section">
      <div className="wrap">
        <div className="home-next-grid">
          <Link href="/admissions">
            <span>01 / ADMISSIONS</span>
            <h3>Apply Now</h3>
            <p>Start your engineering journey. Learn about eligibility, process, and deadlines.</p>
            <b>Begin Application ↗</b>
          </Link>
          <Link href="/academics">
            <span>02 / ACADEMICS</span>
            <h3>Programs</h3>
            <p>Explore our comprehensive UG & PG programs across all engineering branches.</p>
            <b>View Programs ↗</b>
          </Link>
          <Link href="/facilities">
            <span>03 / CAMPUS</span>
            <h3>Infrastructure</h3>
            <p>Discover world-class labs, library, sports facilities, and green campus.</p>
            <b>Explore Campus ↗</b>
          </Link>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="admission-banner">
      <div className="wrap">
        <div>
          <span className="eyebrow">Admissions Open 2025-26</span>
          <h2>Your Engineering Career <span>Starts Here</span></h2>
        </div>
        <Link href="/admissions" className="red-button">Apply Now <span>↗</span></Link>
      </div>
    </section>
  </>;
}
