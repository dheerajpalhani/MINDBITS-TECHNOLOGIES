import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import styles from './Stats.module.css';

const statsData = [
  { value: 150, suffix: '+', label: 'Global Enterprise Clients' },
  { value: 99.9, suffix: '%', label: 'System Uptime Delivered' },
  { value: 50, suffix: 'M+', label: 'Lines of Code Deployed' },
  { value: 24, suffix: '/7', label: 'Dedicated Support' },
];

const Stats = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  return (
    <section className={`section-padding ${styles.statsSection}`}>
      <div className={`container ${styles.container}`} ref={ref}>
        {statsData.map((stat, idx) => (
          <div key={idx} className={styles.statItem}>
            <div className={styles.statValue}>
              {inView ? (
                <CountUp end={stat.value} duration={2.5} decimals={stat.value % 1 !== 0 ? 1 : 0} />
              ) : (
                '0'
              )}
              <span className={styles.suffix}>{stat.suffix}</span>
            </div>
            <p className={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
