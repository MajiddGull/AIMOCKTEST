"use client";

import { motion } from "framer-motion";
import { userProfile } from "@/lib/mock-data";
import { ProgressBar } from "@/components/ui/progress-bar";

export default function UserPage() {
  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/80"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">Profile</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-slate-100">
              {userProfile.name}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Targeting {userProfile.track} {userProfile.targetYear} with a disciplined, AI-assisted workflow.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/70">
            <p className="text-sm text-slate-500 dark:text-slate-400">Active streak</p>
            <p className="text-3xl font-semibold text-slate-900 dark:text-slate-100">{userProfile.streakDays} days</p>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <motion.article
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
        >
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">Preferences</h3>
          <div className="mt-5 space-y-4 text-sm">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/70">
              <p className="text-slate-500 dark:text-slate-400">Timezone</p>
              <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">{userProfile.timezone}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/70">
              <p className="text-slate-500 dark:text-slate-400">Daily Goal</p>
              <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">{userProfile.dailyStudyGoal}</p>
              <ProgressBar value={83} className="mt-3" />
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/70">
              <p className="text-slate-500 dark:text-slate-400">Preferred Session</p>
              <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">{userProfile.preferredSession}</p>
            </div>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
        >
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">Performance Snapshot</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Strengths</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {userProfile.strengths.map((item) => (
                  <li key={item} className="rounded-xl bg-emerald-50 px-3 py-2 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Weak Areas</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {userProfile.weakAreas.map((item) => (
                  <li key={item} className="rounded-xl bg-rose-50 px-3 py-2 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>
      </section>
    </div>
  );
}
