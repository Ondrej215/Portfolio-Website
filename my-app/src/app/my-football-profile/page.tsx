import {Heading} from '../../../components/heading';
import {Subheading} from '../../../components/subheading';
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";


export default function MyFootballProfile() {
    return(
        <>
        <div className={styles.background}>
            <Heading text="My Football Profile"/>
            <hr/>
            <Subheading text="Overview"/>
                <p className={styles.paragraph}>My Football Profile (MFP) is a Python app designed for football fans that enjoy visiting stadiums. It allows the user to:</p>
                <ul className={styles.list}>
                    <li>• View real time football scores</li>
                    <li>• Create an account to track progress</li>
                    <li>• Log visited stadiums and matches</li>
                    <li>• Complete objectives by visiting more stadiums, and level up</li>
                </ul>
                <div className={styles.imagesContainer}>
                    <Image src="/assets/MFPimage2.png" alt="Match Screen Image" width={243} height={450} className={styles.image}></Image>
                    <Image src="/assets/MFPimage3.png" alt="User Login Page" width={700} height={450} className={styles.image}></Image>
                </div>
            <br></br>
            <Subheading text="Technologies Used"/>
                <p className={styles.paragraph}>This app was built in Python but also relies on several other technologies.</p>
                <p className={styles.paragraph}>The online database is hosted and secured with Supabase, allowing users to log details on one device, then sign into your account on another device and seamlessly continue on another. Features such as Row Level Security (RLS), combined with custom policies, ensure that each user can only access their own data, keeping information safe and private.</p>
                <p className={styles.paragraph}>Real-time football scores are retrieved from the football-data.org API. To optimize performance and reduce the number of API calls, each request is designed to fetch all necessary data in one go, avoiding unnecessary additional requests which would take time to fetch. Additionally, assets like football club logos are cached locally, allowing for reuse without repeatedly fetching them from the API.</p>
            <br></br>
            <Subheading text="Goals and Purpose"/>
                <p className={styles.paragraph}>For passionate football fans who visit multiple stadiums, keeping track of past matches, locations, and experiences can become difficult. This app aims to provide a streamlined way to log every stadium visit, including match details, teams, and personal notes. To enhance engagement, users can also complete objectives, such as visiting a certain number of stadiums or attending derby matches, turning their football travels into an interactive challenge.</p>
            <br></br>
            <Subheading text="Features"/>
                <p className={styles.paragraph}>One of the first steps was designing the online database, with a focus on maximizing both efficiency and security using Supabase to host it. To achieve this, I implemented a 3NF relational database structure, which reduced redundant data, improved query performance, and ensured scalability. The final design is shown below.</p>
                <Image src="/assets/DBPlan.png" alt="Database Plan" width={900} height={600} className={styles.image}></Image>
                <p className={styles.paragraph}>After integrating the API and displaying matches, I noticed a significant increase in load times, ranging from 2 to 10 seconds depending on the user's internet speed. This was caused by downloading and converting club logos that weren’t already cached locally. To optimize performance, I implemented multithreading, allowing the app to load key match details first while fetching club logos in the background. This reduced startup times to around one second, greatly improving the user experience.</p>
                <p className={styles.paragraph}>The system for logging stadium visits uses a userStadiumVisits table, where users can record stadium details and visit dates through the app. Once logged in, they can access their visit history at any time.</p>
                <Image src="/assets/MFPimage4.png" alt="User Stadium Visits Page" width={243} height={450} className={styles.image}></Image>
            <br></br>
            <Subheading text="Github Repository"/>
                <Link  className={styles.link} href="https://github.com/Ondrej215/My-Football-Profile" target="_blank" rel="noopener noreferrer">Link Here</Link>
            <br></br>
            <Subheading text="Conclusion"/>
                <p className={styles.paragraph}>The biggest takeaway from this project was learning to integrate external APIs effectively and design efficient databases, both of which were new experiences for me. This project gave me a strong foundation in these areas, and I look forward to building on them in future projects.</p>
                <p className={styles.paragraph}> One key improvement I would make is upgrading to a higher-tier football API that allows more requests. The current request limit prevented me from implementing features like match goalscorers, viewing matches on past or future dates, and displaying the exact match minute. However for this project I was limited to a free tier API. I used this API as its free tier allowed the most requests and included the most leagues compared to other options, this allowed the largest number of concurrent users and the most available data for the app.</p>
                <p className={styles.paragraph}> To work around the limits of the API, I developed an algorithm that estimates the match minute based on the start time, assuming standard half-lengths and halftime durations. This has generally been accurate, usually within three minutes, except in cases of significant match delays. While the app can detect and display postponed or canceled matches, it cannot adjust for long stoppages, which affects the accuracy of the estimated match minute.</p>
            <br></br>
        </div>
        <br></br>
        </>
    )
}