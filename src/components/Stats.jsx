import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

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
    <section className="section-padding bg-accent-blue/5 border-y border-white/5 relative">
      <div className="container grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 text-center" ref={ref}>
        {statsData.map((stat, idx) => (
          <div key={idx} className="flex flex-col gap-2 p-4">
            <div className="text-5xl md:text-6xl font-space font-bold bg-gradient-to-r from-white to-accent-cyan bg-clip-text text-transparent inline-flex items-center justify-center">
              {inView ? (
                <CountUp end={stat.value} duration={2.5} decimals={stat.value % 1 !== 0 ? 1 : 0} />
              ) : (
                '0'
              )}
              <span className="text-3xl md:text-4xl text-accent-cyan ml-1">{stat.suffix}</span>
            </div>
            <p className="text-text-secondary text-sm md:text-base font-semibold uppercase tracking-widest mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
