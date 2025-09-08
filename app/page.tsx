'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Github, Linkedin, Mail, Briefcase, Folder, ExternalLink,
  GraduationCap, Award, FileText,
} from 'lucide-react';

// === Work Experience ===
const experience = [
  {
    company: 'Whiteboard Technologies',
    role: 'Data Analyst Intern',
    period: 'Jul 2025 – Present',
    bullets: [
      'Built interactive Power BI dashboards (sales, RFQ, risk).',
      'Authored API docs for 100+ endpoints; reduced onboarding time by 30%.',
      'Normalized DB schemas; query performance improved 40%.',
    ],
  },
  {
    company: 'Medical Sensors India',
    role: 'Software Development Intern',
    period: 'Jun 2025 – Jul 2025',
    bullets: [
      'Designed PostgreSQL warehouse over 1M+ service logs.',
      'ETL pipelines in Python improved refresh speed by 35%.',
      'SQL dashboards monitored ANPR accuracy for 15+ stakeholders.',
    ],
  },
];

// === Projects ===
const projects = [
  {
    title: 'Smart To-Do App 🌸',
    tag: 'HTML • CSS • JavaScript',
    description:
      'Lightweight, browser-based to-do app with pink aesthetic, natural-language parsing, and a streak tracker.',
    demo: 'https://aditi1968.github.io/aditi-to-do/',
    code: 'https://github.com/Aditi1968/aditi-to-do',
  },
  {
    title: 'TrustScore AI 360',
    tag: 'Power BI • Python • DAX',
    description:
      'Decision intelligence dashboard with KPIs, anomaly detection, and forecasting. Cut manual review by 40%.',
    code: 'https://github.com/Aditi1968/TrustScore-AI-360',
  },
  {
    title: 'Wellbeing Analytics',
    tag: 'Streamlit • SQL • Python',
    description:
      'Preventive health insights with burnout risk classification and cohort analysis over 10k+ records.',
    code: 'https://github.com/Aditi1968/wellbeing-analytics',
  },
  {
    title: 'PPARS — Placement Prep Analytics',
    tag: 'Full-Stack • Analytics • Scheduler',
    description:
      'Feedback ingestion, dashboards, interview repository, and bootcamp scheduler with ICS export.',
    demo: 'https://placement-prep-analytics.onrender.com/',
    code: 'https://github.com/Aditi1968/placement-prep-analytics',
  },
  {
    title: '🍚 Ration Card Management System (RCMS)',
    tag: 'Streamlit • MySQL • DBMS',
    description:
      'Streamlit + MySQL app managing ration card operations with CRUD, triggers, joins, aggregates, nested queries, and role-based authentication.',
    code: 'https://github.com/your-username/ration-card-management-system',
  },
  {
    title: 'Consumer Insights & Media Engagement (Bengaluru — Cloud Kitchens)',
    tag: 'Power BI • MySQL • Python • Streamlit',
    description:
      'Segmentation + media insight layer with a rules-based story recommender and Power BI dashboard.',
    demo: 'https://aditi1968-cloudkitchen-consumer-insight-appstreamlit-app-mwfzag.streamlit.app/',
    code: 'https://github.com/Aditi1968/CloudKitchen-Consumer-Insights',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-indigo-950 text-neutral-100">

      {/* === Hero Section === */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        {/* Animated background glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" />
        </div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent"
        >
          Aditi Vadmal
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-3 text-lg md:text-xl text-indigo-200 font-medium"
        >
          Data Analyst • Analytics Engineer
        </motion.p>

        <div className="mt-6 max-w-3xl text-neutral-300 leading-relaxed space-y-6 text-lg md:text-xl text-center">
  <p>
    I am Aditi Vadmal, a passionate Data Analyst and Analytics Engineer who thrives on
    solving problems with data. My journey has been shaped by a strong academic foundation
    in computer science and practical experience applying analytics to real business challenges.
  </p>
  <p>
    I enjoy exploring patterns, building efficient data models, and crafting meaningful KPIs
    that simplify decision-making for organizations. With expertise in <span className="font-semibold text-indigo-200">SQL</span>, 
    <span className="font-semibold text-pink-200"> Python</span>, <span className="font-semibold text-indigo-200">Power BI</span>, 
    and data engineering concepts, I focus on creating insights that are not only technically
    accurate but also actionable for business stakeholders.
  </p>
  <p>
    My internships have given me opportunities to design scalable data warehouses, optimize
    queries, and build dashboards that improve clarity, speed, and confidence in decision-making.
  </p>
  <p>
    I believe in combining curiosity with precision. Whether it is cleaning messy datasets,
    architecting end-to-end ETL pipelines, or presenting findings to teams, I ensure that
    every step connects back to the bigger picture of business growth and impact.
  </p>
  <p>
    I aim to continue expanding my skills while contributing to data-driven cultures where
    analytics inspires innovation and measurable outcomes.
  </p>
</div>


        {/* Social Links */}
        <div className="mt-8 flex gap-6">
          <a href="https://github.com/Aditi1968" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
            <Github />
          </a>
          <a href="https://www.linkedin.com/in/aditi1968/" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
            <Linkedin />
          </a>
          <a href="mailto:aditivadmal@gmail.com" className="hover:scale-110 transition-transform">
            <Mail />
          </a>
        </div>
      </section>

      {/* === Skills (no diagram) === */}
      <section id="skills" className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-10 text-center">Skills Overview</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Languages & Tools */}
          <div className="bg-gradient-to-br from-neutral-900/80 to-indigo-900/60 border border-indigo-800/30 rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-indigo-300 mb-4">Languages & Tools</h3>
            <div className="flex flex-wrap gap-3">
              {['SQL','Python','MySQL','PostgreSQL','Power BI','Pandas','NumPy','Excel','ETL','Data Modeling','Query Optimization'].map((s,i)=>(
                <span key={i} className="px-3 py-1 text-sm rounded-lg bg-neutral-800 text-neutral-200 border border-neutral-700">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Core Expertise */}
          <div className="bg-gradient-to-br from-neutral-900/80 to-pink-900/50 border border-pink-800/30 rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-pink-300 mb-4">Core Expertise</h3>
            <ul className="list-disc list-inside text-neutral-300 space-y-2 text-sm">
              <li>Star Schema Design</li>
              <li>KPI Engineering</li>
              <li>DAX & Forecasting</li>
              <li>Anomaly Detection</li>
              <li>Dashboard Development</li>
            </ul>
          </div>
        </div>
      </section>

      {/* === Work Experience (timeline) === */}
      <section id="work-experience" className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-12 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-indigo-300" />
          Work Experience
        </h2>

        <div className="relative border-l border-neutral-800 pl-6 space-y-10">
          {experience.map((job, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 shadow-lg" />
              <div className="bg-neutral-900/70 border border-neutral-800 rounded-2xl shadow p-6 hover:border-indigo-500/60 transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <h3 className="text-lg font-semibold">{job.role}</h3>
                  <span className="text-xs px-3 py-1 rounded-full bg-neutral-800 border border-neutral-700 text-neutral-300">
                    {job.period}
                  </span>
                </div>
                <p className="text-sm text-neutral-400">{job.company}</p>
                <ul className="mt-3 list-disc list-inside text-neutral-300 text-sm space-y-1">
                  {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === Education (centered) === */}
      <section id="education" className="py-20 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-6 flex justify-center items-center gap-2">
          <GraduationCap className="w-6 h-6 text-indigo-400" />
          Education
        </h2>

        <div className="relative">
          <div className="absolute -inset-2 bg-gradient-to-r from-indigo-600/10 to-pink-600/10 blur-2xl rounded-3xl" />
          <article className="relative rounded-2xl border border-neutral-800 bg-neutral-900/70 backdrop-blur-md p-8 shadow-lg">
            <h3 className="text-xl font-semibold">PES University, Bengaluru</h3>
            <p className="text-sm text-neutral-400">
              Bachelor of Technology (B.Tech) — Computer Science &amp; Engineering
            </p>
            <p className="text-sm text-neutral-400 mb-6">Expected Graduation: 2026</p>

           

            <h4 className="text-base font-semibold text-pink-300 mb-4">Relevant Coursework</h4>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Supply Chain Management','Data Analytics','Enterprise Business Solutions',
                'Database Technologies','DBMS','Machine Learning','Software Engineering','Cloud Computing',
              ].map((c,i)=>(
                <span key={i} className="text-xs md:text-sm px-3 py-1 rounded-full bg-neutral-800/80 border border-neutral-700 text-neutral-200">
                  {c}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* === Projects (accent cards) === */}
      <section id="projects" className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-12 flex items-center gap-2">
          <Folder className="w-5 h-5 text-pink-300" />
          Projects
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/70 hover:shadow-xl hover:border-indigo-500/60 transition"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-pink-500 opacity-80" />
              <div className="p-6 flex flex-col h-full">
                <h3 className="text-lg font-semibold group-hover:text-pink-300 transition">{p.title}</h3>
                <p className="text-xs uppercase tracking-wide text-neutral-400 mt-1">{p.tag}</p>
                <p className="mt-3 text-sm text-neutral-300 flex-grow">{p.description}</p>
                <div className="mt-5 flex gap-4">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="text-sm inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-pink-600/20 border border-pink-600/40 text-pink-300 hover:bg-pink-600/30 transition">
                      <ExternalLink className="w-4 h-4" /> Demo
                    </a>
                  )}
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noreferrer" className="text-sm inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-indigo-600/20 border border-indigo-600/40 text-indigo-300 hover:bg-indigo-600/30 transition">
                      <Github className="w-4 h-4" /> Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* === Contact === */}
      <section id="contact" className="py-16 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-semibold mb-4">Let’s Work Together</h2>
        <p className="text-neutral-400 mb-6">Open to Data Analyst / Analytics Engineer roles.</p>
        <a href="mailto:aditivadmal@gmail.com" className="inline-block px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold text-lg shadow-lg hover:scale-105 hover:shadow-pink-400/30 transition-all">
          Contact Me
        </a>
      </section>
    </main>
  );
}
