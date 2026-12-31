import Image from "next/image";
import PageHero from "@/components/PageHero";

const facilities = [
  {
    title: "Central Library",
    description: "Our comprehensive library spans 35,172 sq ft with seating for 100 students. Houses 70,737 books across 27,651 titles, international journals, e-resources, and digital archives. Open access system with dedicated reading rooms and research sections.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&q=80",
    features: ["70,000+ Books", "Digital Resources", "Research Journals", "E-Library Access"]
  },
  {
    title: "Advanced Laboratories",
    description: "State-of-the-art laboratories equipped with modern instruments and software for all engineering disciplines. Dedicated labs for AI, IoT, Robotics, VLSI, Embedded Systems, CAD/CAM, and more with industry-standard equipment.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200&q=80",
    features: ["20+ Specialized Labs", "Modern Equipment", "Industry Software", "Research Facilities"]
  },
  {
    title: "Smart Classrooms",
    description: "Technology-enabled classrooms with multimedia projectors, interactive boards, high-speed internet, and audio-visual systems. Conducive learning environment with modern furniture and adequate lighting.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
    features: ["Smart Boards", "Projectors", "AC Classrooms", "Wi-Fi Enabled"]
  },
  {
    title: "Sports Complex",
    description: "Olympic-size sports complex with facilities for cricket, football, basketball, volleyball, tennis, badminton, athletics, and indoor games. Qualified coaches and regular sports events encourage physical fitness and team spirit.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&q=80",
    features: ["Outdoor Courts", "Indoor Games", "Gymnasium", "Qualified Coaches"]
  },
  {
    title: "Hostels",
    description: "Separate hostel facilities for boys and girls with modern amenities. Comfortable rooms, nutritious meals, 24/7 security, medical facilities, and recreational areas. Wardens ensure student safety and well-being.",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&q=80",
    features: ["Secure Accommodation", "Nutritious Food", "Medical Facilities", "Recreation Rooms"]
  },
  {
    title: "Research Centers",
    description: "Dedicated research centers focusing on AI, Machine Learning, IoT, Robotics, Renewable Energy, and Advanced Materials. Equipped with cutting-edge technology and supported by experienced research faculty.",
    image: "https://images.unsplash.com/photo-1581093458791-9d42e284e5fe?w=1200&q=80",
    features: ["AI Research Lab", "IoT Center", "Robotics Lab", "Innovation Hub"]
  },
  {
    title: "Auditorium & Seminar Halls",
    description: "Modern auditorium with 1000+ seating capacity and state-of-the-art audio-visual systems. Multiple seminar halls for workshops, conferences, and guest lectures by industry experts and researchers.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    features: ["1000+ Capacity", "AV Systems", "Seminar Halls", "Conference Rooms"]
  },
  {
    title: "Cafeteria & Dining",
    description: "Spacious cafeteria serving hygienic, nutritious food with varied menu options. Modern kitchen facilities and dining areas provide comfortable eating environment for students and staff.",
    image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=1200&q=80",
    features: ["Hygienic Food", "Varied Menu", "Spacious Dining", "Affordable Prices"]
  },
  {
    title: "Transportation",
    description: "Well-maintained bus fleet covering extensive routes across the city. GPS-enabled buses with trained drivers and attendants ensure safe and comfortable commute for students and staff.",
    image: "https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?w=1200&q=80",
    features: ["GPS Tracking", "Extensive Routes", "Trained Drivers", "Safe Commute"]
  },
  {
    title: "Medical Facilities",
    description: "On-campus medical center with qualified doctors and nurses available during working hours. First-aid facilities, emergency care, and tie-ups with nearby hospitals for comprehensive healthcare.",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1200&q=80",
    features: ["Qualified Doctors", "First Aid", "Emergency Care", "Hospital Tie-ups"]
  },
  {
    title: "Innovation Lab & Incubation Center",
    description: "SPARK Incubation Center supporting student entrepreneurs with mentorship, funding, and infrastructure. Maker spaces with 3D printers, prototyping tools, and collaboration areas for innovative projects.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200&q=80",
    features: ["Maker Space", "3D Printing", "Prototyping Tools", "Startup Support"]
  },
  {
    title: "Green Campus",
    description: "Eco-friendly campus spread across 50 acres with lush greenery, botanical gardens, and sustainable practices. Rainwater harvesting, solar panels, and waste management systems promote environmental consciousness.",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80",
    features: ["50 Acre Campus", "Green Spaces", "Solar Power", "Eco-friendly"]
  }
];

export default function Facilities() {
  return <>
    <PageHero 
      title="Our Facilities" 
      subtitle="World-class infrastructure supporting academic excellence, research, and holistic student development."
    />

    <section className="wrap detail-section" style={{paddingTop: '85px', paddingBottom: '85px'}}>
      <div className="facilities-grid">
        {facilities.map((facility, idx) => (
          <article key={idx} className="facility-modern-card">
            <div className="facility-modern-image">
              <Image 
                src={facility.image} 
                alt={facility.title} 
                fill 
                unoptimized 
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="facility-modern-content">
              <span className="facility-number">0{idx + 1}</span>
              <h3>{facility.title}</h3>
              <p>{facility.description}</p>
              <div className="facility-features">
                {facility.features.map((feature, i) => (
                  <span key={i} className="facility-feature-badge">{feature}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section style={{padding: '85px 0', background: '#f9fafb'}}>
      <div className="wrap">
        <div className="section-heading center">
          <span className="eyebrow">Campus Life</span>
          <h2>Experience World-Class Infrastructure</h2>
          <p style={{maxWidth: '720px', margin: '20px auto 0', fontSize: '16px', lineHeight: '1.75', color: '#5d6873'}}>
            Our campus is designed to provide students with an environment that fosters learning, innovation, and personal growth. From cutting-edge laboratories to recreational facilities, we ensure every aspect of campus life supports your success.
          </p>
        </div>
      </div>
    </section>
  </>;
}
