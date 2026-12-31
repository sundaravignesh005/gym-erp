import Image from "next/image";
import Link from "next/link";

const achievements = [
  {
    category: "Academic Excellence",
    title: "Top Rankings & Accreditations",
    description: "Rated AAA by Career360 as one of India's Best Engineering Institutes 2024. NAAC A+ accredited with NBA approval for all programs. Consistently ranked among top 100 engineering colleges in India.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80",
    achievements: [
      "NAAC A+ Grade with 3.5 CGPA",
      "NBA Accreditation for all UG programs",
      "Career360 AAA Rating 2024",
      "NIRF Ranked Institution",
      "Autonomous Status granted by UGC"
    ]
  },
  {
    category: "Placement Records",
    title: "Outstanding Career Opportunities",
    description: "Achieved 95% placement rate with students placed in top companies including Amazon, Microsoft, Google, Caterpillar, HPE, Infosys, TCS, and Wipro. Highest package offered: 45 LPA.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80",
    achievements: [
      "95% Overall Placement Rate",
      "Highest Package: 45 LPA",
      "Average Package: 7.2 LPA",
      "250+ Companies recruiting",
      "Multiple offers for 60% students"
    ]
  },
  {
    category: "Research & Innovation",
    title: "Leading Research Contributions",
    description: "Faculty and students have published 150+ research papers in international journals. Active participation in national and international conferences. CII Awards, IEI Awards, and multiple national hackathon victories.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200&q=80",
    achievements: [
      "150+ Research Publications",
      "CII Best Engineering Institute Award",
      "IEI Academic Excellence Award",
      "National Hackathon Winners 2024",
      "10+ Patents filed"
    ]
  },
  {
    category: "Infrastructure",
    title: "World-Class Facilities",
    description: "State-of-the-art campus with modern laboratories, comprehensive library with 70,000+ books, sports facilities, and technology-enabled classrooms. Eco-friendly green campus spread across 50 acres.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
    achievements: [
      "50 Acre Green Campus",
      "Central Library with 70,000+ books",
      "Advanced Research Centers",
      "Smart Classrooms",
      "Olympic-size Sports Complex"
    ]
  },
  {
    category: "Student Development",
    title: "Holistic Growth Programs",
    description: "Comprehensive personality development programs, leadership training, technical clubs, cultural activities, and sports events. Active NSS and NCC units contributing to social service.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80",
    achievements: [
      "25+ Technical Clubs",
      "Active NSS & NCC Units",
      "Annual Cultural Festivals",
      "Leadership Development Programs",
      "International Exchange Programs"
    ]
  },
  {
    category: "Industry Collaboration",
    title: "Global Partnerships",
    description: "Partnerships with 2350+ companies globally including industry leaders in IT, manufacturing, automotive, and research sectors. Regular industry expert sessions, workshops, and internship opportunities.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80",
    achievements: [
      "2350+ Global Partners",
      "MOUs with Industry Leaders",
      "Regular Industry Workshops",
      "Internship Programs",
      "Joint Research Projects"
    ]
  },
  {
    category: "Entrepreneurship",
    title: "Innovation & Startup Support",
    description: "Business Incubation Centre (SPARK) supporting budding entrepreneurs with mentorship, funding, and infrastructure. Successfully incubated 15+ startups with combined valuation of 50 Cr+.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1200&q=80",
    achievements: [
      "15+ Incubated Startups",
      "SPARK Incubation Center",
      "Entrepreneurship Development Cell",
      "Funding Support Available",
      "Mentorship by Industry Experts"
    ]
  },
  {
    category: "Student Achievements",
    title: "Awards & Recognition",
    description: "Students have won numerous national and international competitions in coding, robotics, design, innovation, and sports. Regular participation and victories in Smart India Hackathon, ACM ICPC, and other prestigious events.",
    image: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=1200&q=80",
    achievements: [
      "Smart India Hackathon Winners",
      "ACM ICPC Regional Finalists",
      "National Robotics Champions",
      "Design Competition Winners",
      "Sports Excellence Awards"
    ]
  }
];

export default function Achievements() {
  return <>
    <section className="page-hero" style={{
      backgroundImage: `linear-gradient(90deg,#10243de8,#10243d88),url(https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80)`
    }}>
      <div className="wrap">
        <span className="eyebrow">Excellence & Recognition</span>
        <h1>Our Achievements</h1>
        <p>Celebrating milestones in academics, research, placements, and student development that define our commitment to excellence.</p>
      </div>
    </section>

    <section className="wrap detail-section" style={{paddingTop: '85px', paddingBottom: '85px'}}>
      <div className="achievements-detailed-grid">
        {achievements.map((item, idx) => (
          <div key={idx} className="achievement-detailed-card">
            <div className="achievement-detailed-image">
              <Image 
                src={item.image} 
                alt={item.title} 
                fill 
                unoptimized 
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="achievement-detailed-content">
              <span className="category">{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className="achievement-detailed-list">
                {item.achievements.map((ach, i) => (
                  <li key={i}>{ach}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section style={{padding: '85px 0', background: '#f9fafb'}}>
      <div className="wrap">
        <div className="section-heading center">
          <span className="eyebrow">Join Our Legacy</span>
          <h2>Be Part of Something Greater</h2>
          <p style={{maxWidth: '680px', margin: '20px auto 0', fontSize: '16px', lineHeight: '1.75', color: '#5d6873'}}>
            Our achievements are built on the hard work and dedication of our students, faculty, and staff. Join us to create your own success story and contribute to our growing legacy of excellence.
          </p>
        </div>
        <div style={{textAlign: 'center', marginTop: '42px'}}>
          <Link href="/admissions" className="red-button">
            Apply for Admission <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  </>;
}
