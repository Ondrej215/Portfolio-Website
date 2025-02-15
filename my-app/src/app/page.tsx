import {Heading} from '../../components/heading';
import {ProjectCard} from '../../components/projectCard';

export default function Home() {
    return(
    <>
    <Heading text="Projects"></Heading>
    <div className="flex flex-col md:flex-row gap-4">
      <ProjectCard title="My Football Profile" desc="A Python app with online database integration, enabling users to create accounts, log match and stadium visits, and view real-time football scores through an API." imagePath="/assets/MFPimage.png" webLink="/my-football-profile" year="2024"/>
      <ProjectCard title="Strategy F.C." desc="A Python-based football management game where you refine tactics, train and sign players, manage finances, and make key decisions to drive your team’s success." imagePath="/assets/SFCimage.png" webLink="/strategy-fc" year="2023"/>
      <ProjectCard title="Physics Equations Program" desc="An interactive Python tool that helps users test their knowledge of GCSE Physics equations and their units. Ideal for boosting confidence and exam preparation." imagePath="/assets/PEimage.png" webLink="/physics-equations-program" year="2023"/>
    </div>
    </>)
}