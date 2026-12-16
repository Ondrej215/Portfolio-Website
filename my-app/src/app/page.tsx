import { Heading } from '../../components/heading';
import { Subheading } from '../../components/subheading';
import { ProjectCard } from '../../components/projectCard';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Introduction */}
      <section className="hero">
        <div className="hero-content">

          <Heading text="Hi, I'm Ondrej."></Heading>

          <Subheading text="Computer Science student at the University of Oxford."></Subheading>

          <p className="hero-description">
            I enjoy building software and exploring the mathematical
            and theoretical foundations of computer science, particularly
            algorithms, problem-solving and artificial intelligence.
          </p>

          <div className="hero-buttons">
            <Link href="/about" className="button-primary">
              More about me <span>→</span>
            </Link>

            <a
              href="https://github.com/Ondrej215"
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/ondrej-vamos/"
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="projects-section">
        <Heading text="Selected Projects"></Heading>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-6 md:px-12">
        <ProjectCard title="French Conjugation Coach" desc="An interactive French learning platform designed to help students practise verb conjugations and track their progress." imagePath="/assets/SFCimage.png" webLink="/strategy-fc" year="2025" />
        <ProjectCard title="Chess Engine" desc="A Python-based football management game where you refine tactics, train and sign players, manage finances, and make key decisions to drive your team’s success." imagePath="/assets/SFCimage.png" webLink="/strategy-fc" year="2025" />
        <ProjectCard title="My Football Profile" desc="A Python app with online database integration, enabling users to create accounts, log match and stadium visits, and view real-time football scores through an API." imagePath="/assets/MFPimage.png" webLink="/my-football-profile" year="2024" />
        <ProjectCard title="Strategy F.C." desc="A Python-based football management game where you refine tactics, train and sign players, manage finances, and make key decisions to drive your team’s success." imagePath="/assets/SFCimage.png" webLink="/strategy-fc" year="2023" />
      </div>
      </section>
    </>)
}