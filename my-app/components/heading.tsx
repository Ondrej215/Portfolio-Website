import React from "react";
import styles from './shared.module.css';

type HeadingProps = {
  text: string;  // Text to be displayed as the heading
};

export function Heading({ text}: HeadingProps) {

  return (
    <h1 className={styles.heading}>
      {text}
    </h1>
  );
}