"use client";

import { useMemo } from "react";
import styles from "./page.module.css";

type Point = {
  title: string;
  description: string;
  impact: "High" | "Medium" | "Low";
  stakeholders: string[];
};

const advantages: Point[] = [
  {
    title: "Personalized Learning Pathways",
    description:
      "Adaptive platforms tailor lesson difficulty, pacing, and content to the learner's proficiency level, helping students progress faster.",
    impact: "High",
    stakeholders: ["K-12 students", "Test prep learners", "Teachers"]
  },
  {
    title: "Scalable Access to Quality Content",
    description:
      "AI-driven content generation and recommendation engines deliver localized, curriculum-aligned resources across multiple Indian languages.",
    impact: "High",
    stakeholders: ["Tier 2 & 3 students", "State education boards", "EdTech startups"]
  },
  {
    title: "Data-Informed Instruction",
    description:
      "Automated analytics surface learning gaps, enabling teachers to focus interventions where they matter most rather than on manual grading.",
    impact: "Medium",
    stakeholders: ["Government schools", "Private tutors", "School administrators"]
  },
  {
    title: "Operational Efficiency",
    description:
      "AI chatbots manage admissions, counseling, and doubt resolution 24/7, reducing cost-to-serve for institutions.",
    impact: "Medium",
    stakeholders: ["Coaching centres", "Universities", "EdTech support teams"]
  },
  {
    title: "Inclusivity Features",
    description:
      "Speech-to-text, text-to-speech, and visual aids support learners with disabilities and those with limited digital literacy.",
    impact: "Low",
    stakeholders: ["Learners with disabilities", "Non-English speakers", "NGOs"]
  }
];

const disadvantages: Point[] = [
  {
    title: "Digital Divide & Accessibility",
    description:
      "Limited device ownership, patchy broadband, and gender gaps in digital access restrict AI benefits to urban and affluent segments.",
    impact: "High",
    stakeholders: ["Rural students", "Girls in low-income households", "Government schools"]
  },
  {
    title: "Bias & Local Context Gaps",
    description:
      "Global AI models often fail to capture Indian curricula nuances and socio-cultural diversity, leading to inaccurate recommendations.",
    impact: "High",
    stakeholders: ["State board learners", "Regional language students", "Policy makers"]
  },
  {
    title: "Data Privacy & Consent Risks",
    description:
      "Weak enforcement of data protection norms in schools and coaching centres raises concerns around student profiling and surveillance.",
    impact: "Medium",
    stakeholders: ["Parents", "School administrators", "Regulators"]
  },
  {
    title: "Teacher Deskilling",
    description:
      "Over-reliance on automated grading and lesson plans can reduce teacher agency and undermine pedagogical innovation.",
    impact: "Medium",
    stakeholders: ["Teachers", "Teacher training institutes", "Unions"]
  },
  {
    title: "High Implementation Costs",
    description:
      "AI deployments demand investments in devices, cloud infrastructure, and change management that many institutions cannot afford.",
    impact: "Low",
    stakeholders: ["Budget-constrained schools", "SME EdTech startups", "State governments"]
  }
];

const policySignals = [
  {
    name: "National Education Policy (NEP) 2020",
    insight:
      "Encourages the use of adaptive software and AI for personalized learning while stressing digital infrastructure development."
  },
  {
    name: "Pradhan Mantri eVIDYA",
    insight:
      "Pushes multi-platform content delivery (TV, radio, DIKSHA) but highlights the need for AI tools that can function offline."
  },
  {
    name: "Digital Personal Data Protection Act 2023",
    insight:
      "Sets consent requirements, yet schools need guidance on managing minors' data in AI ecosystems."
  }
];

export default function Page() {
  const advCount = advantages.length;
  const disadvCount = disadvantages.length;

  const stakeholderSet = useMemo(() => {
    const set = new Set<string>();
    [...advantages, ...disadvantages].forEach((item) => {
      item.stakeholders.forEach((stakeholder) => set.add(stakeholder));
    });
    return Array.from(set).sort();
  }, []);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <p className={styles.tagline}>Briefing Note · India EdTech</p>
        <h1>Advantages & Disadvantages of AI in Indian EdTech</h1>
        <p className={styles.lead}>
          A practitioner-focused overview covering learner outcomes, equity considerations, and
          policy guardrails for deploying artificial intelligence across India&apos;s education
          technology ecosystem.
        </p>
        <div className={styles.metrics}>
          <div>
            <span className={styles.metricValue}>{advCount}</span>
            <span className={styles.metricLabel}>Advantages</span>
          </div>
          <div>
            <span className={styles.metricValue}>{disadvCount}</span>
            <span className={styles.metricLabel}>Disadvantages</span>
          </div>
          <div>
            <span className={styles.metricValue}>{stakeholderSet.length}</span>
            <span className={styles.metricLabel}>Impacted Stakeholder Groups</span>
          </div>
        </div>
      </header>

      <section className={styles.section}>
        <h2>Why AI Matters for Indian Learners</h2>
        <p>
          India hosts one of the world&apos;s largest K-12 and higher-education populations. AI can
          help bridge teaching shortages, personalize instruction at scale, and expand access to
          multilingual, affordable learning experiences. However, the success of AI adoption hinges
          on infrastructure, pedagogy, and regulatory maturity.
        </p>
      </section>

      <section className={styles.gridSection}>
        <article>
          <h3>Key Advantages</h3>
          <ul className={styles.pointList}>
            {advantages.map((point) => (
              <li key={point.title} className={styles.pointCard}>
                <div className={styles.pointHeader}>
                  <h4>{point.title}</h4>
                  <span className={`${styles.impact} ${styles[`impact${point.impact}`]}`}>
                    {point.impact} impact
                  </span>
                </div>
                <p>{point.description}</p>
                <div className={styles.stakeholders}>
                  {point.stakeholders.map((stakeholder) => (
                    <span key={stakeholder}>{stakeholder}</span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </article>
        <article>
          <h3>Key Disadvantages</h3>
          <ul className={styles.pointList}>
            {disadvantages.map((point) => (
              <li key={point.title} className={styles.pointCard}>
                <div className={styles.pointHeader}>
                  <h4>{point.title}</h4>
                  <span className={`${styles.impact} ${styles[`impact${point.impact}`]}`}>
                    {point.impact} impact
                  </span>
                </div>
                <p>{point.description}</p>
                <div className={styles.stakeholders}>
                  {point.stakeholders.map((stakeholder) => (
                    <span key={stakeholder}>{stakeholder}</span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className={styles.section}>
        <h2>Implementation Considerations</h2>
        <div className={styles.considerations}>
          <div>
            <h4>Equity & Access</h4>
            <p>
              Blend AI interventions with community learning centers, device libraries, and offline
              first design to reduce exclusion. Partnerships with BharatNet and CSR programs can
              finance connectivity.
            </p>
          </div>
          <div>
            <h4>Capacity Building</h4>
            <p>
              Invest in teacher professional development that emphasizes critical use of AI insights
              rather than automation. Encourage co-creation of content with local teachers.
            </p>
          </div>
          <div>
            <h4>Governance & Ethics</h4>
            <p>
              Adopt transparent data governance policies, audit AI models for bias, and align with
              India&apos;s National Digital Education Architecture (NDEAR) standards.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Policy Signals to Watch</h2>
        <ul className={styles.policyList}>
          {policySignals.map((signal) => (
            <li key={signal.name}>
              <strong>{signal.name}</strong>
              <p>{signal.insight}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Next Steps for Stakeholders</h2>
        <div className={styles.nextSteps}>
          <div>
            <h4>EdTech Founders</h4>
            <p>
              Pilot bilingual AI tutors in Tier 2 cities, measure offline engagement, and partner
              with state boards for curriculum validation.
            </p>
          </div>
          <div>
            <h4>Policy Makers</h4>
            <p>
              Define procurement standards and sandbox regulations for AI tools in schools while
              expanding digital infrastructure subsidies.
            </p>
          </div>
          <div>
            <h4>Investors & CSR Leaders</h4>
            <p>
              Support ventures focusing on inclusive AI infrastructure, including low-bandwidth
              delivery, vernacular content, and data literacy programs.
            </p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>
          Compiled for education innovators evaluating AI adoption strategies in India. Updated{" "}
          {new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
          })}
          .
        </p>
      </footer>
    </main>
  );
}
