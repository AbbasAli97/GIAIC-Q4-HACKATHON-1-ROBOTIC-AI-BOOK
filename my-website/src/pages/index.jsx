import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header style={{ padding: '4rem 0', textAlign: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
      <div className="container">
        <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold' }}>{siteConfig.title}</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Master AI and Robotics with our step-by-step guide</p>
        <div>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro" 
            style={{ padding: '1rem 2rem', borderRadius: '8px', fontWeight: 'bold' }}>
            Get Started - Free 🚀
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title="Welcome to AI-BOOK"
      description="The ultimate guide to Artificial Intelligence and Robotics">
      <HomepageHeader />
      <main style={{ padding: '3rem 0' }}>
        <div className="container">
          <div className="row" style={{ textAlign: 'center' }}>
            <div className="col col--4">
              <h3>🤖 Robotics</h3>
              <p>Learn how to build and program your own robots from scratch.</p>
            </div>
            <div className="col col--4">
              <h3>🧠 AI Logic</h3>
              <p>Deep dive into Neural Networks and Machine Learning models.</p>
            </div>
            <div className="col col--4">
              <h3>🚀 Journey</h3>
              <p>Track your progress and build real-world AI projects.</p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}