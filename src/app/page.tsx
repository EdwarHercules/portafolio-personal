import AboutSection from "../components/AboutSection";
import ProjectsSection from "../components/ProjectsSection";
import SkillsSection from "../components/SkillsSection";
import CertificatesSection from "../components/CertificatesSection";
import ContactForm from "../components/ContactForm";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Edwar Hércules",
  url: "https://edwarhercules.site",
  image: "https://edwarhercules.site/traje.jpg",
  jobTitle: "Full Stack Developer",
  description:
    "Ingeniero Eléctrico y Full Stack Developer de Honduras especializado en Java, Spring Boot, React, Next.js, Docker y Google Cloud.",
  email: "eduarhercules1999@gmail.com",
  telephone: "+50488564756",
  nationality: {
    "@type": "Country",
    name: "Honduras",
  },
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Universidad Nacional Autónoma de Honduras",
      url: "https://www.unah.edu.hn",
    },
  ],
  knowsAbout: [
    "Java", "Spring Boot", "React", "Next.js", "Python",
    "Docker", "Google Cloud Platform", "Apache Airflow",
    "MySQL", "PostgreSQL", "TypeScript", "Ingeniería Eléctrica",
  ],
  sameAs: [
    "https://www.linkedin.com/in/edwar-h%C3%A9rcules-877897270",
    "https://github.com/EdwarHercules",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Edwar Hércules — Portafolio",
  url: "https://edwarhercules.site",
  description:
    "Portafolio profesional de Edwar Hércules, Full Stack Developer e Ingeniero Eléctrico.",
  author: {
    "@type": "Person",
    name: "Edwar Hércules",
  },
  inLanguage: "es",
  copyrightYear: 2025,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Header />
      <HeroSection />
      <main className="flex flex-col font-[family-name:var(--font-geist-sans)]">
        <div id="about">
          <AboutSection />
        </div>
        <ProjectsSection />
        <SkillsSection />
        <CertificatesSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
