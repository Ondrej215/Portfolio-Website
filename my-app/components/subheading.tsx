import React, { ReactNode } from "react";
import styles from './shared.module.css';

type SubheadingProps = {
  children: ReactNode;  // Text to be displayed as the heading
};

export function Subheading({ children }: SubheadingProps) {

  return (
    <h1 className={styles.subheading}>
      {children}
    </h1>
  );
}