"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";

const departments = {
  "Computer Science & Engineering": {
    description: "Our Computer Science & Engineering department offers cutting-edge education in software development, artificial intelligence, machine learning, and data science. Students gain hands-on experience through industry projects and internships.",
    highlights: [
      "Advanced AI & Machine Learning Labs",
      "Industry partnerships with top tech companies",
      "Research focus on Deep Learning and NLP",
      "100% placement rate in leading IT companies",
      "State-of-the-art computing facilities"
    ],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
    programs: ["B.Tech in CSE", "M.Tech in CSE", "Ph.D in Computer Science"],
    careers: ["Software Engineer", "Data Scientist", "AI Engineer", "Full Stack Developer", "Cloud Architect"]
  },
  "Electronics & Communication": {
    description: "The ECE department focuses on VLSI design, embedded systems, wireless communication, and signal processing. Our curriculum blends theoretical knowledge with practical applications in modern electronics.",
    highlights: [
      "Advanced VLSI Design Lab",
      "5G and IoT Research Centers",
      "Embedded Systems Development",
      "Industry-standard equipment",
      "Collaboration with semiconductor companies"
    ],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80",
    programs: ["B.Tech in ECE", "M.Tech in VLSI", "M.Tech in Communication Systems"],
    careers: ["VLSI Engineer", "Embedded Developer", "Network Engineer", "Telecom Specialist", "IoT Developer"]
  },
  "Mechanical Engineering": {
    description: "Our Mechanical Engineering program emphasizes design, manufacturing, thermal engineering, and automation. Students work with CAD/CAM software, robotics, and advanced manufacturing technologies.",
    highlights: [
      "Modern CAD/CAM Labs",
      "Robotics and Automation Center",
      "CNC Machining Facilities",
      "Industry collaborations",
      "Research in sustainable technologies"
    ],
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80",
    programs: ["B.Tech in Mechanical", "M.Tech in Manufacturing", "M.Tech in Thermal Engineering"],
    careers: ["Design Engineer", "Manufacturing Engineer", "Automation Engineer", "Quality Engineer", "R&D Engineer"]
  },
  "Civil Engineering": {
    description: "The Civil Engineering department trains students in structural engineering, environmental engineering, geotechnical engineering, and construction management with focus on sustainable infrastructure development.",
    highlights: [
      "Structural Analysis Labs",
      "Environmental Engineering Lab",
      "Geotechnical Testing Facilities",
      "Smart construction technologies",
      "Green building practices"
    ],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80",
    programs: ["B.Tech in Civil", "M.Tech in Structural Engineering", "M.Tech in Environmental Engineering"],
    careers: ["Structural Engineer", "Project Manager", "Site Engineer", "Urban Planner", "Environmental Consultant"]
  },
  "Electrical & Electronics": {
    description: "EEE department focuses on power systems, control systems, renewable energy, and electrical machines. Our labs are equipped with modern power electronics and energy management systems.",
    highlights: [
      "Power Systems Lab",
      "Renewable Energy Center",
      "Control Systems Lab",
      "Smart Grid Technologies",
      "Industrial automation training"
    ],
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80",
    programs: ["B.Tech in EEE", "M.Tech in Power Systems", "M.Tech in Control Systems"],
    careers: ["Power Engineer", "Control Systems Engineer", "Energy Consultant", "Electrical Designer", "Automation Engineer"]
  },
  "Artificial Intelligence & Data Science": {
    description: "Our newest department offers specialized education in artificial intelligence, deep learning, big data analytics, and data engineering. Students work on real-world AI projects and cutting-edge research.",
    highlights: [
      "Advanced AI Research Lab",
      "Big Data Analytics Center",
      "Cloud Computing Infrastructure",
      "Industry AI projects",
      "Collaboration with tech giants"
    ],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    programs: ["B.Tech in AI & DS", "M.Tech in Data Science", "Ph.D in Artificial Intelligence"],
    careers: ["AI Engineer", "Data Scientist", "ML Engineer", "Data Engineer", "Research Scientist"]
  }
};

type Dept = keyof typeof departments;

export default function Academics() {
  const [selected, setSelected] = useState<Dept>("Computer Science & Engineering");
  const current = departments[selected];

  return <>
    <PageHero 
      title="Academics" 
      subtitle="Comprehensive engineering programs with industry-focused curriculum and world-class facilities."
    />
    
    <section className="wrap detail-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Our Departments</span>
          <h2>Choose Your Engineering Path</h2>
          <p style={{maxWidth: '640px', marginTop: '16px', fontSize: '16px', lineHeight: '1.7', color: '#5d6873'}}>
            Explore our comprehensive engineering programs designed to prepare you for successful careers in technology and innovation. Each department offers state-of-the-art facilities and experienced faculty.
          </p>
        </div>
      </div>

      <div className="stage-tabs dept-tabs">
        {(Object.keys(departments) as Dept[]).map(dept => (
          <button 
            key={dept} 
            aria-pressed={dept === selected} 
            onClick={() => setSelected(dept)}
          >
            {dept}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={selected}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="dept-detail-panel"
        >
          <div className="dept-detail-image">
            <Image 
              src={current.image} 
              alt={selected} 
              fill 
              unoptimized 
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          
          <div className="dept-detail-content">
            <span className="eyebrow">{selected}</span>
            <h2>{selected}</h2>
            <p className="dept-description">{current.description}</p>
            
            <div className="dept-section">
              <h3>Key Highlights</h3>
              <ul className="dept-highlights-list">
                {current.highlights.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="dept-programs-careers">
              <div className="dept-section">
                <h3>Programs Offered</h3>
                <ul className="dept-programs-list">
                  {current.programs.map(prog => (
                    <li key={prog}>{prog}</li>
                  ))}
                </ul>
              </div>

              <div className="dept-section">
                <h3>Career Opportunities</h3>
                <ul className="dept-careers-list">
                  {current.careers.map(career => (
                    <li key={career}>{career}</li>
                  ))}
                </ul>
              </div>
            </div>

            <Link href="/admissions" className="red-button" style={{marginTop: '28px'}}>
              Apply for Admission <span>↗</span>
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>

    <section style={{padding: '85px 0', background: '#f9fafb'}}>
      <div className="wrap">
        <div className="section-heading center">
          <span className="eyebrow">Academic Excellence</span>
          <h2>Why Our Programs Stand Out</h2>
        </div>
        <div className="features-grid" style={{marginTop: '48px'}}>
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Industry-Relevant Curriculum</h3>
            <p>Courses designed in collaboration with industry experts to meet current market demands and future trends.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔬</div>
            <h3>Research Opportunities</h3>
            <p>Active research programs with publications in international journals and funding from government agencies.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👨‍🏫</div>
            <h3>Experienced Faculty</h3>
            <p>Highly qualified professors with Ph.D degrees and extensive industry and research experience.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏢</div>
            <h3>Industry Partnerships</h3>
            <p>Collaborations with leading companies for internships, projects, and direct placement opportunities.</p>
          </div>
        </div>
      </div>
    </section>
  </>;
}
