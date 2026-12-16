import React, { ReactNode } from "react";
import styles from './shared.module.css';

type HeadingProps = {
  children: ReactNode;
};

export function Heading({ children }: HeadingProps) {
  return (
    <h1 className={styles.heading}>
      {children}
    </h1>
  );
}