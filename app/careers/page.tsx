import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const jobOpenings = [
  {
    title: "Assistant Professor - Computer Science",
    department: "CSE Department",
    type: "Full-time",
    experience: "2-5 years",
    qualification: "M.Tech/Ph.D in Computer Science",
    description: "Seeking passionate educators with expertise in AI, Machine Learning, or Software Engineering. Responsibilities include teaching, research, and mentoring students.",
    requirements: [
      "M.Tech or Ph.D in Computer Science/Related field",
      "Strong programming and research background",
      "Excellent communication skills",
      "Publications in reputed journals (preferred)"
    ]
  },
  {
    title: "Assistant Professor - Electronics & Communication",
    department: "ECE Department",
    type: "Full-time",
    experience: "2-5 years",
    qualification: "M.Tech/Ph.D in ECE",
    description: "Looking for faculty members specializing in VLSI, Embedded Systems, or Communication Engineering. Must be committed to academic excellence and student development.",
    requirements: [
      "M.Tech or Ph.D in ECE/Related field",
      "Experience in VLSI/Embedded Systems",
      "Research publications",
      "Industry experience (advantage)"
    ]
  },
  {
    title: "Assistant Professor - Mechanical Engineering",
    department: "Mechanical Department",
    type: "Full-time",
    experience: "2-5 years",
    qualification: "M.Tech/Ph.D in Mechanical",
    description: "Faculty position for teaching Design, Manufacturing, or Thermal Engineering. Candidates with industry experience and research interests are encouraged to apply.",
    requirements: [
      "M.Tech or Ph.D in Mechanical Engineering",
      "CAD/CAM expertise",
      "Strong analytical skills",
      "Teaching experience preferred"
    ]
  },
  {
    title: "Lab Instructor - Computer Science",
    department: "CSE Department",
    type: "Full-time",
    experience: "1-3 years",
    qualification: "B.Tech/M.Tech in CSE",
    description: "Responsible for conducting practical sessions, maintaining lab equipment, and assisting students with programming assignments and projects.",
    requirements: [
      "B.Tech or M.Tech in Computer Science",
      "Proficiency in programming languages",
      "Lab management experience",
      "Patient and student-friendly attitude"
    ]
  },
  {
    title: "Placement Officer",
    department: "Training & Placement",
    type: "Full-time",
    experience: "3-7 years",
    qualification: "MBA/Any Graduate",
    description: "Manage campus recruitment activities, build relationships with companies, organize training programs, and ensure high placement rates for students.",
    requirements: [
      "MBA or equivalent qualification",
      "Experience in campus placements",
      "Strong industry connections",
      "Excellent communication and negotiation skills"
    ]
  },
  {
    title: "Administrative Officer",
    department: "Administration",
    type: "Full-time",
    experience: "3-5 years",
    qualification: "Any Graduate",
    description: "Handle administrative tasks, coordinate between departments, manage documentation, and support academic and non-academic operations.",
    requirements: [
      "Graduate in any discipline",
      "Administrative experience in educational institutions",
      "Computer proficiency",
      "Organizational skills"
    ]
  }
];

const benefits = [
  {
    icon: "💰",
    title: "Competitive Salary",
    description: "Industry-standard compensation packages with regular increments and performance bonuses."
  },
  {
    icon: "📚",
    title: "Professional Development",
    description: "Support for research, conferences, workshops, and higher education opportunities."
  },
  {
    icon: "🏥",
    title: "Health Benefits",
    description: "Comprehensive health insurance coverage for employees and their families."
  },
  {
    icon: "🎯",
    title: "Work-Life Balance",
    description: "Flexible working hours and supportive environment that values personal time."
  },
  {
    icon: "🌱",
    title: "Career Growth",
    description: "Clear career progression paths with opportunities for leadership roles."
  },
  {
    icon: "👥",
    title: "Collaborative Culture",
    description: "Work with experienced colleagues in a multicultural, innovative environment."
  }
];

export default function Careers() {
  return <>
    <PageHero 
      title="Careers" 
      subtitle="Join our team of passionate educators and professionals shaping the future of engineering education."
    />

    <section className="wrap detail-section" style={{paddingTop: '85px'}}>
      <div className="career-intro">
        <div>
          <span className="eyebrow">Work With Us</span>
          <h2>Build Your Career at Our Institution</h2>
          <p>We are always looking for talented, passionate individuals who share our commitment to academic excellence and student development. Join a multicultural environment with highly qualified colleagues and opportunities to take on new challenges.</p>
        </div>
        <div className="career-intro-image">
          <Image 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80" 
            alt="Team collaboration" 
            fill 
            unoptimized 
            sizes="(max-width: 768px) 100vw, 45vw"
          />
        </div>
      </div>
    </section>

    <section style={{padding: '85px 0', background: '#f9fafb'}}>
      <div className="wrap">
        <div className="section-heading center">
          <span className="eyebrow">Why Join Us</span>
          <h2>Benefits & Perks</h2>
        </div>
        <div className="features-grid" style={{marginTop: '48px'}}>
          {benefits.map((benefit, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="wrap detail-section" style={{paddingTop: '85px', paddingBottom: '85px'}}>
      <div className="section-heading">
        <div>
          <span className="eyebrow">Current Openings</span>
          <h2>Available Positions</h2>
          <p style={{maxWidth: '640px', marginTop: '16px', fontSize: '16px', lineHeight: '1.7', color: '#5d6873'}}>
            Explore our current job openings and find the perfect opportunity to grow your career in engineering education.
          </p>
        </div>
      </div>

      <div className="jobs-grid">
        {jobOpenings.map((job, idx) => (
          <div key={idx} className="job-card">
            <div className="job-header">
              <div>
                <h3>{job.title}</h3>
                <p className="job-department">{job.department}</p>
              </div>
              <div className="job-badges">
                <span className="job-badge type">{job.type}</span>
                <span className="job-badge exp">{job.experience}</span>
              </div>
            </div>
            <p className="job-qualification">📋 {job.qualification}</p>
            <p className="job-description">{job.description}</p>
            <div className="job-requirements">
              <strong>Requirements:</strong>
              <ul>
                {job.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </div>
            <Link href="/apply-job" className="job-apply-button">
              Apply Now <span>→</span>
            </Link>
          </div>
        ))}
      </div>
    </section>

    <section style={{padding: '85px 0', background: 'linear-gradient(135deg,#10243d 0%,#1a3558 100%)', color: '#fff'}}>
      <div className="wrap" style={{textAlign: 'center'}}>
        <span className="eyebrow" style={{color: '#ffd05a'}}>Join Our Team</span>
        <h2 style={{margin: '18px auto', maxWidth: '720px', color: '#fff', fontSize: 'clamp(32px,4.5vw,52px)'}}>
          Don't See a Position That Fits?
        </h2>
        <p style={{maxWidth: '680px', margin: '0 auto 32px', fontSize: '16px', lineHeight: '1.75', opacity: '.92'}}>
          We're always interested in hearing from talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
        </p>
        <a 
          href="mailto:recruitment@engineering.edu?subject=Career Enquiry" 
          className="red-button"
        >
          Email Your Resume <span>↗</span>
        </a>
      </div>
    </section>
  </>;
}
