"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useTest, type ExamType, type QuestionStatus, type SubjectKey } from "@/hooks/use-test";
import { ProgressBar } from "@/components/ui/progress-bar";

type TestEngineProps = {
  examType: ExamType;
};

const subjectSubtitle: Partial<Record<SubjectKey, string>> = {
  Biology: "Botany & Zoology",
};

function formatTime(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((totalSeconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

function createInitialStatuses(subjectTabs: SubjectKey[], questionCount: number) {
  return subjectTabs.reduce(
    (accumulator, subject) => ({
      ...accumulator,
      [subject]: Object.fromEntries(
        Array.from({ length: questionCount }, (_, index) => [index + 1, "notVisited" as QuestionStatus]),
      ),
    }),
    {} as Record<SubjectKey, Record<number, QuestionStatus>>,
  );
}

function paletteClassForStatus(status: QuestionStatus) {
  switch (status) {
    case "answered":
      return "bg-emerald-500 text-white border-emerald-500";
    case "marked":
      return "bg-purple-500 text-white border-purple-500";
    case "notAnswered":
      return "bg-rose-500 text-white border-rose-500";
    case "notVisited":
    default:
      return "bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-950/70 dark:text-slate-400 dark:border-slate-800";
  }
}

function statusLabel(status: QuestionStatus) {
  switch (status) {
    case "answered":
      return "Saved";
    case "marked":
      return "Marked for Review";
    case "notAnswered":
      return "Visited but Not Answered";
    case "notVisited":
    default:
      return "Not Visited";
  }
}

export function TestEngine({ examType }: TestEngineProps) {
  const { paper, isLoading, error } = useTest(examType);
  const [activeSubject, setActiveSubject] = useState<SubjectKey | null>(null);
  const [questionStatus, setQuestionStatus] = useState<Record<SubjectKey, Record<number, QuestionStatus>> | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<SubjectKey, Record<number, string>>>({} as Record<
    SubjectKey,
    Record<number, string>
  >);
  const [activeQuestionIndexBySubject, setActiveQuestionIndexBySubject] = useState<Record<SubjectKey, number>>({} as Record<
    SubjectKey,
    number
  >);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [instructionsOpen, setInstructionsOpen] = useState(false);

  useEffect(() => {
    if (!paper) {
      return;
    }

    setActiveSubject(paper.subjectTabs[0]);
    setQuestionStatus(createInitialStatuses(paper.subjectTabs, paper.questionCount));
    setSelectedAnswers(
      paper.subjectTabs.reduce(
        (accumulator, subject) => ({
          ...accumulator,
          [subject]: {},
        }),
        {} as Record<SubjectKey, Record<number, string>>,
      ),
    );
    setActiveQuestionIndexBySubject(
      paper.subjectTabs.reduce(
        (accumulator, subject) => ({
          ...accumulator,
          [subject]: 0,
        }),
        {} as Record<SubjectKey, number>,
      ),
    );
    setTimeRemaining(paper.durationSeconds);
  }, [paper]);

  useEffect(() => {
    if (!paper) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setTimeRemaining((current) => (current > 0 ? current - 1 : current));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [paper]);

  const paperQuestionCount = paper?.questionCount ?? 0;
  const activeQuestionIndex = activeSubject ? activeQuestionIndexBySubject[activeSubject] ?? 0 : 0;
  const activeQuestion = activeSubject ? paper?.subjects[activeSubject]?.[activeQuestionIndex] : undefined;
  const currentSelection = activeSubject && activeQuestion ? selectedAnswers[activeSubject][activeQuestion.id] : undefined;
  const statusesForSubject = activeSubject && questionStatus ? questionStatus[activeSubject] : undefined;

  const stats = useMemo(() => {
    if (!statusesForSubject) {
      return { answeredCount: 0, markedCount: 0, visitedCount: 0, completion: 0, paletteProgress: 0 };
    }

    const answeredCount = Object.values(statusesForSubject).filter((status) => status === "answered").length;
    const markedCount = Object.values(statusesForSubject).filter((status) => status === "marked").length;
    const visitedCount = Object.values(statusesForSubject).filter((status) => status === "notAnswered").length;
    const completion = Math.round((answeredCount / paperQuestionCount) * 100);
    const paletteProgress = (answeredCount + markedCount + visitedCount) / paperQuestionCount;

    return { answeredCount, markedCount, visitedCount, completion, paletteProgress };
  }, [paperQuestionCount, statusesForSubject]);

  const setCurrentIndex = (subject: SubjectKey, nextIndex: number) => {
    if (!paper) {
      return;
    }

    const questionIndex = ((nextIndex % paper.questionCount) + paper.questionCount) % paper.questionCount;
    setActiveQuestionIndexBySubject((current) => ({
      ...current,
      [subject]: questionIndex,
    }));

    const questionNumber = questionIndex + 1;
    setQuestionStatus((current) => {
      if (!current) {
        return current;
      }

      const existingStatus = current[subject][questionNumber];
      if (existingStatus === "notVisited") {
        return {
          ...current,
          [subject]: {
            ...current[subject],
            [questionNumber]: "notAnswered",
          },
        };
      }
      return current;
    });
  };

  const updateQuestionStatus = (subject: SubjectKey, questionNumber: number, status: QuestionStatus) => {
    setQuestionStatus((current) => {
      if (!current) {
        return current;
      }

      return {
        ...current,
        [subject]: {
          ...current[subject],
          [questionNumber]: status,
        },
      };
    });
  };

  const goNext = () => {
    if (!activeSubject) {
      return;
    }
    setCurrentIndex(activeSubject, activeQuestionIndex + 1);
  };

  const goPrevious = () => {
    if (!activeSubject) {
      return;
    }
    setCurrentIndex(activeSubject, activeQuestionIndex - 1);
  };

  const handleJump = (questionIndex: number) => {
    if (!activeSubject) {
      return;
    }
    setCurrentIndex(activeSubject, questionIndex);
  };

  const handleAnswerChange = (option: string) => {
    if (!activeSubject || !activeQuestion) {
      return;
    }

    setSelectedAnswers((current) => ({
      ...current,
      [activeSubject]: {
        ...current[activeSubject],
        [activeQuestion.id]: option,
      },
    }));
  };

  const saveAndNext = () => {
    if (!activeSubject || !activeQuestion) {
      return;
    }

    updateQuestionStatus(activeSubject, activeQuestion.id, currentSelection ? "answered" : "notAnswered");
    goNext();
  };

  const markForReviewAndNext = () => {
    if (!activeSubject || !activeQuestion) {
      return;
    }

    updateQuestionStatus(activeSubject, activeQuestion.id, "marked");
    goNext();
  };

  const clearResponse = () => {
    if (!activeSubject || !activeQuestion) {
      return;
    }

    setSelectedAnswers((current) => ({
      ...current,
      [activeSubject]: {
        ...current[activeSubject],
        [activeQuestion.id]: "",
      },
    }));

    updateQuestionStatus(activeSubject, activeQuestion.id, "notAnswered");
  };

  if (isLoading || !paper || !activeSubject || !questionStatus || !activeQuestion || !statusesForSubject) {
    return (
      <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <p className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">Loading test paper...</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Preparing the exam shell and question bank.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 p-8 text-center text-rose-700 shadow-sm dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-200">
        <p className="font-display text-2xl font-semibold">Unable to load exam data</p>
        <p className="mt-2 text-sm">{error}</p>
      </div>
    );
  }

  const paletteCount = Array.from({ length: paper.questionCount }, (_, index) => index + 1);

  return (
    <div className="space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-6"
      >
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">Exam Portal</p>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100 sm:text-3xl">
              {paper.examName}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {examType} mode • {paper.questionCount} questions • single-question view
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/70">
              <p className="text-xs uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">Countdown</p>
              <p className="mt-1 font-display text-2xl font-semibold tracking-[0.12em] text-slate-900 dark:text-slate-100">
                {formatTime(timeRemaining)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInstructionsOpen(true)}
              className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-950"
            >
              View Instructions
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {paper.subjectTabs.map((subject) => {
            const isActive = subject === activeSubject;
            return (
              <button
                key={subject}
                type="button"
                onClick={() => setActiveSubject(subject)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-slate-900 text-white shadow-sm dark:bg-slate-100 dark:text-slate-950"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400 dark:hover:bg-slate-950"
                }`}
              >
                {subject}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/70">
            <p className="text-xs uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">Saved</p>
            <p className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">{stats.answeredCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/70">
            <p className="text-xs uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">Marked</p>
            <p className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">{stats.markedCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/70">
            <p className="text-xs uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">Completion</p>
            <p className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">{stats.completion}%</p>
          </div>
        </div>

        <ProgressBar value={stats.paletteProgress * 100} className="mt-5" />
      </motion.section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.95fr)]">
        <AnimatePresence mode="wait">
          <motion.section
            key={`${activeSubject}-${activeQuestion.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-6"
          >
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">
                  {activeSubject}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  Question {activeQuestion.id}
                </h3>
                {subjectSubtitle[activeSubject] ? (
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subjectSubtitle[activeSubject]}</p>
                ) : null}
              </div>
              <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-400">
                {statusLabel(statusesForSubject[activeQuestion.id])}
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-lg leading-9 text-slate-800 dark:text-slate-200 sm:text-xl">
                  {activeQuestion.question}
                </p>
                {activeQuestion.latex ? (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-3 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                    Placeholder for react-katex rendering: {activeQuestion.latex}
                  </div>
                ) : null}
                {activeQuestion.hasImage ? (
                  <div className="flex h-40 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white text-sm text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-500">
                    Question image placeholder
                  </div>
                ) : null}
              </div>

              <div className="grid gap-3">
                {activeQuestion.options.map((option, optionIndex) => {
                  const isSelected = currentSelection === option;
                  return (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-4 transition-all duration-200 ${
                        isSelected
                          ? "border-blue-400 bg-blue-50 text-blue-900 shadow-sm dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-100"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-950"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${activeQuestion.id}`}
                        checked={isSelected}
                        onChange={() => handleAnswerChange(option)}
                        className="mt-1 h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="flex flex-1 items-center justify-between gap-4">
                        <span className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-500 dark:bg-slate-900 dark:text-slate-300">
                            {String.fromCharCode(65 + optionIndex)}
                          </span>
                          <span className="text-sm sm:text-base">{option}</span>
                        </span>
                        <span className="text-xs uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                          {isSelected ? "Selected" : "Option"}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={goPrevious}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-950"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-950"
                >
                  Next
                </button>
              </div>
            </div>
          </motion.section>
        </AnimatePresence>

        <aside className="rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">Question Palette</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Live status across the entire subject paper</p>
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">1-90</span>
          </div>

          <div className="mt-4 max-h-[calc(100vh-24rem)] overflow-y-auto pr-1">
            <div className="grid grid-cols-6 gap-2 sm:grid-cols-7 xl:grid-cols-5">
              {paletteCount.map((questionNumber) => {
                const status = statusesForSubject[questionNumber];
                const isActive = questionNumber - 1 === activeQuestionIndex;

                return (
                  <button
                    key={questionNumber}
                    type="button"
                    onClick={() => handleJump(questionNumber - 1)}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${paletteClassForStatus(status)} ${
                      isActive ? "ring-2 ring-slate-900 ring-offset-2 ring-offset-white dark:ring-slate-100 dark:ring-offset-slate-950" : ""
                    }`}
                    aria-label={`Jump to question ${questionNumber}`}
                  >
                    {questionNumber}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-600" /> Not Visited
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500" /> Visited but Not Answered
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-emerald-500" /> Saved
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-purple-500" /> Marked for Review
            </div>
          </div>
        </aside>
      </section>

      <div className="sticky bottom-4 z-20">
        <div className="rounded-3xl border border-slate-200/80 bg-white/95 px-4 py-4 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 sm:px-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-slate-500 dark:text-slate-400">
              {currentSelection ? `Selected option: ${currentSelection}` : "No option selected for this question."}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={markForReviewAndNext}
                className="rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-950"
              >
                Mark for Review & Next
              </button>
              <button
                type="button"
                onClick={clearResponse}
                className="rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-950"
              >
                Clear Response
              </button>
              <button
                type="button"
                onClick={saveAndNext}
                className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
              >
                Save & Next
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {instructionsOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm"
            onClick={() => setInstructionsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">
                    Instructions
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    Exam Guidelines
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInstructionsOpen(false)}
                  className="rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300"
                >
                  Close
                </button>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                <li>• Use subject tabs to switch between sections without losing question state.</li>
                <li>• Palette colors follow the exam portal status conventions across the full paper.</li>
                <li>• Save & Next commits the response; Clear Response resets the current item.</li>
                <li>• The LaTeX area is a placeholder for react-katex integration later.</li>
              </ul>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
