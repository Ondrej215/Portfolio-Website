import { Heading } from '../../components/heading';
import { ProjectCard } from '../../components/projectCard';
import { Subheading } from '../../components/subheading';

export default function Home() {
  return (
    <>
      <Heading>Hi, I'm Ondrej.</Heading>
      <Subheading>Computer Science student at University of Oxford</Subheading>
      <div className="flex flex-col md:flex-row gap-4">
        <ProjectCard title="French Conjugation Coach" desc="An interactive French learning platform designed to help students practise verb conjugations and track their progress." imagePath="/assets/SFCimage.png" webLink="/strategy-fc" year="2025" />
        <ProjectCard title="My Football Profile" desc="A Python app with online database integration, enabling users to create accounts, log match and stadium visits, and view real-time football scores through an API." imagePath="/assets/MFPimage.png" webLink="/my-football-profile" year="2024" />
        <ProjectCard title="Strategy F.C." desc="A Python-based football management game where you refine tactics, train and sign players, manage finances, and make key decisions to drive your team’s success." imagePath="/assets/SFCimage.png" webLink="/strategy-fc" year="2023" />
      </div>
    </>)
}