import React from "react";
import styles from './shared.module.css';
import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
    title: string; // title of project
    desc: string; // project description
    imagePath: string; // path of project image
    webLink: string; // link of the page the card sends you to
    year: string; // year the project was made in
}

export function ProjectCard({ title, desc, imagePath, webLink, year}: ProjectCardProps) {
    return(
        <Link href={webLink} passHref prefetch>
            <div className={styles.card}>
                {imagePath && <Image src={imagePath} alt={title} className={styles.image} width={300} height={200} />}
                <div className={styles.content}>
                    <h2 className={styles.title}>{title}</h2>
                    <br></br>
                    <p className={styles.desc}>{desc}</p>
                    <h4 className={styles.year}>Made in {year}</h4>
                </div>
            </div>
        </Link>
    );
}