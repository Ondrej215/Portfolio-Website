import {Heading} from '../../../components/heading';
import {Subheading} from '../../../components/subheading';
import styles from "./page.module.css";
import Link from "next/link";

export default function StrategyFC() {
    return(
        <>
        <div className={styles.background}>
            <Heading text="Strategy FC"></Heading>
            <hr/>
            <Subheading text="Overview"/>
                <p className={styles.paragraph}>Strategy FC is an immersive football management simulation that was made with the goal of being one of the most comprehensive football management games. The game features a custom club creation system and 5 full leagues with a structured hierarchy. Mechanics such as the player morale system, player contracts and the match engine are simulated with mathematical models that factor in several weighted attributes, made to ensure a strategic and evolving experience. The user can interact with these systems by managing club operations through the menus, such as finances, training and tactic management, which all have their effect on different areas of the club and the matches.</p>
            
            <br></br>
            <Subheading text="Technologies Used"/>
                <p className={styles.paragraph}>Placeholder</p>

            <br></br>
            <Subheading text="Goals and Purpose"/>
                <p className={styles.paragraph}>Placeholder</p>

            <br></br>
            <Subheading text="Features"/>
                <p className={styles.paragraph}>Placeholder</p>

            <br></br>
            <Subheading text="Github Repository"/>
            <Link  className={styles.link} href="https://github.com/Ondrej215/Strategy-F.C." target="_blank" rel="noopener noreferrer">Link Here</Link>
        
            <br></br>
            <Subheading text="Conclusion"/>
                <p className={styles.paragraph}>Placeholder</p>

            <br></br>
        </div>
        <br></br>
        </>
    )
}