import {Heading} from '../../../components/heading';
import {Subheading} from '../../../components/subheading';
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";

export default function PhysicsEquationsProgram() {
    return(
        <>
        <>
        <div className={styles.background}>
            <Heading text="Physics Equations Program"></Heading>
            <hr/>
            <Subheading text="Overview"/>
                <p className={styles.paragraph}>Placeholder</p>
            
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
            <Link  className={styles.link} href="https://github.com/Ondrej215/GCSE-Physics-Equations" target="_blank" rel="noopener noreferrer">Link Here</Link>
        
            <br></br>
            <Subheading text="Conclusion"/>
                <p className={styles.paragraph}>Placeholder</p>

            <br></br>
        </div>
        <br></br>
        </>
        </>
    )
}