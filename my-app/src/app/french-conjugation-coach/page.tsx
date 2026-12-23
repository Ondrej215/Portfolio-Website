import { Heading } from "../../../components/heading"
import { Subheading } from "../../../components/subheading"
import Link from "next/link"
import Image from "next/image"

export default function FrenchConjugationCoach() {
    return (<>
        <div className="background">
            <Heading text="French Conjugation Coach"/>

            <Subheading text="Overview"></Subheading>
                <p className="paragraph">
                    French Conjugation Coach is a web application I developed to make practising French verb conjugations more accessible and engaging. I originally created it to address a problem I had encountered in French learning: practising conjugations can become repetitive, unrewarding and it can be difficult to identify areas that need improvement.
                </p>

                <p className="paragraph">
                    The application provides an interactive environment where students can practise their conjugations, monitor their progress and develop confidence in using different French tenses. It adds motivation to practise through live leaderboards in each class set up by a teacher. At a local school, approximately 100 students used the platform with the final result being succesful in most of its goals.
                </p>

                <div className="imagesContainer">
                    <Image src="/assets/FCCimage4.png" alt="an example question" width={550} height={450} className="image"></Image>
                    <Image src="/assets/FCCimage3.png" alt="example question feedback" width={550} height={450} className="image"></Image>
                </div>
            <br></br>
            <Subheading text="Technologies Used"></Subheading>
                <ul className="list">
                    <li>• Next.js and React: Used to create a modern, engaging user interface. It provides visual feedback such as feedback on students' answers as they work through verbs, and allows users to navigate through the various pages: the home page, verb practise page, classes page, settings and help page. It also provides a layout that adapts to both mobile and computer screens</li>
                    <li>• Typescript and Javascript: Used to calculate feedback data for students and teachers to see how well different verbs and tenses are beign conjugated, as well as manage the leaderboards and generate verb conjugation questions.</li>
                    <li>• Supabase: Used for managing the 3NF database, user authentication and creating live leaderboards.</li>
                </ul>
                <Image src="/assets/FCCimage2.png" alt="the signup page" width={550} height={450} className="image"></Image>
            <br></br>
            <Subheading text="Goals and Purpose"></Subheading>
                <p className="paragraph">
                    The primary goal was to create a more engaging way for students to practise French conjugations, while making it easier to identify weaknesses and track improvement. Users can see their improvement through various tracked statistics such as tense accuracies, their points and their daily streak encouraging them to continue practicing.
                </p>
                <div className="imagesContainer">
                    <Image src="/assets/FCCimage5.png" alt="post-drill overview" width={550} height={450} className="image"></Image>
                    <Image src="/assets/FCCimage6.png" alt="profile page statistics" width={550} height={450} className="image"></Image>
                </div>
                <p className="paragraph">
                    Alongside the educational purpose, I wanted to explore how a relatively complex linguistic system could be represented efficiently in software. French verbs follow recurring conjugation patterns, meaning that many verbs share the same rules, while others introduce specific irregularities.
                </p>
                <p className="paragraph">
                    Rather than manually storing every conjugated form of every verb, I researched these patterns and designed a more efficient database structure. Verbs could be assigned to conjugation groups, allowing the application to generate their regular forms from shared rules and store only the exceptions for irregular verbs. This reduced unnecessary duplication by at least an estimated 80% and made the system easier to maintain and extend.
                </p>
            <br></br>
            <Subheading text="Features"></Subheading>
                <p className="paragraph">
                    The application provides an interactive environment for students to practise French verb conjugations, with their performance recorded to help them monitor their progress. Accuracy is tracked across individual tenses, allowing students to identify specific areas where they may need further practice.
                </p>
                <p className="paragraph">
                    Students can also join classes, making it easier to organise practice within a school environment, and compete on leaderboards which introduce a competitive element to encourage more regular engagement.
                </p>
                <div className="imagesContainer">
                    <Image src="/assets/FCCimage7.png" alt="classes rules and overview" width={550} height={450} className="image"></Image>
                    <Image src="/assets/FCCimage8.png" alt="classes leaderboard and statistics" width={550} height={450} className="image"></Image>
                </div>
                <p className="paragraph">
                    Behind the practice system, conjugations are generated using shared grammatical patterns, with individual exceptions accounted for where necessary. This allows the application to support a wide range of French verbs without needing to store every conjugated form separately.
                </p>
            <br></br>
            <Subheading text="Github Repository and Website Link"></Subheading>
                <p className="paragraph">
                    The GitHub repository can be found via the link below
                </p>
                <Link className="link" href="https://github.com/Ondrej215/French-Conjugation-Coach" target="_blank" rel="noopener noreferrer">
                    GitHub Repository
                </Link>
                <p className="paragraph">
                    The live website can also be accessed below
                </p>
                <Link className="link" href="https://french-conjugation-coach.vercel.app/" target="_blank" rel="noopener noreferrer">
                    French Conjugation Coach
                </Link>
            <br></br>
            <Subheading text="Conclusion"></Subheading>
                <p className="paragraph">
                    Developing the French Conjugation Coach gave me the opportunity to apply software engineering to a practical problem and create something that benefited other students. Seeing approximately 100 students use the application, alongside a 35% increase in average practice time, demonstrated the potential impact of the project.
                </p>
                <p className="paragraph">
                    One of the most valuable aspects of the development process was designing the conjugation system. Researching the underlying linguistic patterns and translating them into an efficient data model challenged me to think beyond simply making the application work, and instead consider how to make its underlying structure scalable and maintainable.
                </p>
                <p className="paragraph">
                    Overall, the project strengthened my experience in full-stack development while reinforcing my interest in breaking down complex problems and designing effective computational solutions.
                </p>
            <br></br>
        </div>
    </>
    )
}