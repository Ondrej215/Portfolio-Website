import {Heading} from '../../../components/heading';
import {Subheading} from '../../../components/subheading';
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image"

export default function StrategyFC() {
    return(
        <>
        <div className={styles.background}>
            <Heading text="Strategy FC"></Heading>
            <hr/>
            <Subheading text="Overview"/>
                <p className={styles.paragraph}>Strategy FC is an immersive football management simulation that was made with the goal of being one of the most comprehensive football management games. The game features a custom club creation system and 5 full leagues with a structured hierarchy.</p>
                <p className={styles.paragraph}>Mechanics such as the player morale system, player contracts and the match engine are simulated with mathematical models that factor in several weighted attributes, made to ensure a strategic and evolving experience. The user can interact with these systems by managing club operations through the menus, such as finances, training and tactic management, which all have their effect on different areas of the club and the matches.</p>
                <div className={styles.imagesContainer}>
                    <Image src="/assets/SFCimage2.png" alt="Matches Page Image" width={550} height={450} className={styles.image}></Image>
                    <Image src="/assets/SFCimage3.png" alt="Finances Page Image" width={550} height={450} className={styles.image}></Image>
                </div>
            <br></br>
            <Subheading text="Technologies Used"/>
                <p className={styles.paragraph}>This app was developed using Python and the Tkinter GUI module to create an effective and interactive display for the user. Tkinter was used for its simple built-in support with Python, the focus of the project was also much more on the backend to manage the various areas of the app and there was no need for any complex graphic design, therefore choosing a lightweight module such as Tkinter was more appropriate.</p>
                <p className={styles.paragraph}>A double round-robin scheduling algorithm is used to simulate league matches that the user does not participate in. Match results are determined using a simplified algorithm that considers only the teams' attack and defense attributes, rather than the full set of factors used in user-controlled matches. This approach ensures the league remains realistic while maintaining fast simulation times. To validate the system, multiple full-season simulations were run to ensure a balance between realism and randomness, adding variety to the results.</p>
                <p className={styles.paragraph}>Additional modules such as multithreading were used to optimise performance. The multithreading module allows tasks to run concurrently by including more threads ontop of the default main thread, allowing more complicated tasks to be performed quicker. This was especially useful for simulating days in the career as there were multiple background processes such as player development, training sessions and scouting that were concurrently happening in the background. Multithreading ensured a better user experience by increasing the speed of simulating.</p>
            <br></br>
            <Subheading text="Goals and Purpose"/>
                <p className={styles.paragraph}>This project's focus was on realistic football management, allowing the user to oversee various aspects of a club while incorporating their own management style. A key goal was to provide the satisfaction of achieving promotions, winning leagues and cup trophies, and growing a club, something I believe has been executed well.</p>
                <p className={styles.paragraph}>This project was also a significant step in learning to manage larger codebases. It improved my grasp of modularisation, commenting, variable naming, and scoping, leading to more maintainable and efficient code that has shaped my future projects.</p>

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