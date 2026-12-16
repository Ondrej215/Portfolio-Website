import React from "react";
import styles from './shared.module.css';

type SubheadingProps = {
  text: string;  // Text to be displayed as the heading
};

export function Subheading({ text}: SubheadingProps) {

  return (
    <h1 className={styles.subheading}>
      {text}
    </h1>
  );
}