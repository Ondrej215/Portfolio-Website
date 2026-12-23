import Image from "next/image"
import styles from "./page.module.css"

export default function About() {
    return (
        <main className={styles.container}>

            {/* About Me */}
            <section className={styles.aboutSection}>
                <div className={styles.aboutText}>
                    <h1>About Me</h1>
                    <p>
                        I'm a Computer Science student at the University of Oxford
                        with a particular interest in algorithms, problem-solving
                        and the theoretical side of computing.
                    </p>
                    <p>
                        I enjoy exploring how things work, developing software
                        projects and learning new technologies. I'm particularly
                        interested in the mathematical ideas and algorithms
                        that underpin computer science.
                    </p>
                </div>

                <div className={styles.imageWrapper}>
                    <Image
                        src="/assets/pfpimage.jpg"
                        alt="Profile picture"
                        width={300}
                        height={400}
                        className={styles.profileImage}
                    />
                </div>
            </section>

            {/* Experience */}
            <section className={styles.section}>
                <h2>Experience</h2>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <div>
                            <h3>Full Stack Product Development Micro-internship</h3>
                            <p className={styles.subtitle}>Safer Industries</p>
                        </div>
                        <span className={styles.date}>December 2026</span>
                    </div>

                    <p>
                        Worked as part of a team of 5 developing a personal CRM
                        application using Next.js, React and Supabase.
                        I took responsibility for database design and
                        authentication, contributing to the application's
                        database structure, security policies and user
                        authentication.
                    </p>

                    <div className={styles.tags}>
                        <span>Next.js / React</span>
                        <span>TypeScript</span>
                        <span>Git / GitHub</span>
                        <span>Supabase</span>
                        <span>PostgreSQL</span>
                    </div>
                </div>
            </section>

            {/* Education */}
            <section className={styles.section}>
                <h2>Education</h2>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <div>
                            <h3>University of Oxford</h3>
                            <p className={styles.subtitle}>MCompSci Computer Science</p>
                        </div>
                        <span className={styles.date}>2026 - 2030</span>
                    </div>

                    <p>
                        Studying Computer Science at Keble College, with a focus
                        on developing a strong mathematical and theoretical
                        foundation alongside practical programming skills.
                    </p>

                    <div className={styles.courses}>
                        <p className={styles.courseYear}>First Year</p>
                        <div className={styles.tags}>
                            <span>Discrete Mathematics</span>
                            <span>Linear Algebra</span>
                            <span>Probability</span>
                            <span>Functional Programming</span>
                            <span>Imperative Programming</span>
                            <span>Design & Analysis of Algorithms</span>
                            <span>Digital Systems</span>
                            <span>Continuous Mathematics</span>
                            <span>Introduction to Proof Systems</span>
                        </div>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <div>
                            <h3>King Alfred School</h3>
                            <p className={styles.subtitle}>A-levels</p>
                        </div>
                        <span className={styles.date}>2019 - 2026</span>
                    </div>

                    <p>
                        Achieved four A*s in Mathematics, Further
                        Mathematics, Computer Science and French.
                    </p>
                    <div className={styles.cardHeader}>
                        <p className={styles.subtitle}>GCSEs</p>
                    </div>

                    <p>
                        Achieved grade 9s (A*s) in Computer Science, Maths, Further Maths, Combined Science and French
                    </p>

                    <div className={styles.tags}>
                        <span className={styles.wideTag}>
                            Achieved the top grades of my cohort at A-level and GCSE
                        </span>
                    </div>

                </div>
            </section>

        </main>
    )
}