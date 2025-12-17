import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

// Assuming HomepageFeatures component is located at src/components/HomepageFeatures.js
// If your component is elsewhere, please update this import path.
import HomepageFeatures from '../components/HomepageFeatures';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        {/* Glassmorphism effect for the title and subtitle container */}
        <div className={styles.glassmorphismCard}>
          <h1 className="hero__title">AI-BOOK: The Robotics Guide</h1>
          <p className="hero__subtitle">
            Learn AI, Machine Learning, and Robotics from scratch.
          </p>
          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--lg"
              to="/docs/intro">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Home - ${siteConfig.title}`}
      description="AI-BOOK: Learn AI, Machine Learning, and Robotics from scratch with comprehensive guides and hands-on projects.">
      <HomepageHeader />
      <main>
        {/* The HomepageFeatures component will be rendered here */}
        <HomepageFeatures />
      </main>
    </Layout>
  );
}