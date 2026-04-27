"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { testsByStream } from "@/lib/mock-data";

type StreamType = "JEE" | "NEET";

const streams: StreamType[] = ["JEE", "NEET"];

export default function TestsPage() {
  const [activeStream, setActiveStream] = useState<StreamType>("JEE");
  const papers = useMemo(() => testsByStream[activeStream], [activeStream]);

  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/80"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">PYQ Directory</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-slate-100">
          Previous Year Papers, elegantly organized.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Browse by stream and year. This is your quick launchpad for high-quality revision rounds.
        </p>

        <div className="mt-6 inline-flex rounded-full border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950/70">
          {streams.map((stream) => {
            const active = stream === activeStream;
            return (
              <button
                key={stream}
                onClick={() => setActiveStream(stream)}
                className={`relative rounded-full px-6 py-2 text-sm font-semibold transition-colors ${
                  active ? "text-white dark:text-slate-950" : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="stream-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-slate-900 dark:bg-slate-100"
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  />
                ) : null}
                {stream}
              </button>
            );
          })}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/test-engine"
              className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
            >
              Open Test Engine
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Clean, one-question-at-a-time exam flow for focused practice.
            </p>
          </div>
        </div>
      </motion.section>

      <section className="space-y-4">
        {papers.map((group, groupIndex) => (
          <motion.article
            key={group.year}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: groupIndex * 0.07 }}
            className="rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">{group.year}</h3>
              <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300">
                {group.papers.length} paper{group.papers.length > 1 ? "s" : ""}
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {group.papers.map((paper) => (
                <div
                  key={paper.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 transition-transform duration-300 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100">{paper.title}</h4>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
                    <span className="rounded-full bg-white px-2.5 py-1 text-slate-600 dark:bg-slate-900 dark:text-slate-300">{paper.questions} Qs</span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-slate-600 dark:bg-slate-900 dark:text-slate-300">{paper.duration}</span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-slate-600 dark:bg-slate-900 dark:text-slate-300">{paper.difficulty}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </section>
    </div>
  );
}
