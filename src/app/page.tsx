"use client";

import { motion } from "framer-motion";
import { dashboardStats, weakSubjectStats, weeklyProgress } from "@/lib/mock-data";
import { ProgressBar } from "@/components/ui/progress-bar";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/80"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">Dashboard</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-slate-100">
          Keep your prep focused, calm, and measurable.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Your AI-guided planning workspace for JEE and NEET. Track performance trends, review weak
          chapters, and stay consistent with high-impact practice.
        </p>
      </motion.section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((item, index) => (
          <motion.article
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-slate-100">{item.value}</p>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="rounded-full bg-emerald-100 px-2 py-1 font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                {item.trend}
              </span>
              <span className="text-slate-500 dark:text-slate-400">{item.helper}</span>
            </div>
          </motion.article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <motion.article
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
        >
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">Weak Subjects Radar</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Prioritize these chapters in your next plan cycle.</p>
          <div className="mt-6 space-y-4">
            {weakSubjectStats.map((subject) => (
              <div key={subject.subject} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-200">{subject.subject}</span>
                  <span className="text-slate-500 dark:text-slate-400">{subject.score}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className={`${subject.colorClass} h-full rounded-full`} style={{ width: `${subject.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
        >
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">Weekly Intensity</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Question quality and completion consistency.</p>
          <div className="mt-6 flex items-end gap-3">
            {weeklyProgress.map((entry) => (
              <div key={entry.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="relative h-44 w-full rounded-xl bg-slate-100 p-1 dark:bg-slate-800/70">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${entry.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.04 * entry.value }}
                    className="absolute bottom-1 left-1 right-1 rounded-lg bg-gradient-to-t from-cyan-500 to-teal-400"
                  />
                </div>
                <span className="text-xs font-medium text-slate-500">{entry.day}</span>
              </div>
            ))}
          </div>
        </motion.article>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">Study Plan Completion</h3>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">This week: 78% done</span>
        </div>
        <ProgressBar value={78} className="mt-4" />
      </motion.section>
    </div>
  );
}
