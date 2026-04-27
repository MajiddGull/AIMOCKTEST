"use client";

import { useEffect, useMemo, useState } from "react";

export type ExamType = "JEE" | "NEET";
export type SubjectKey = "Physics" | "Chemistry" | "Mathematics" | "Biology";
export type QuestionStatus = "notVisited" | "notAnswered" | "answered" | "marked";

export type QuestionTemplate = {
  stem: string;
  options: [string, string, string, string];
  correctAnswer: string;
  hasImage?: boolean;
  latex?: string;
};

export type ExamQuestion = {
  id: number;
  subject: SubjectKey;
  question: string;
  options: [string, string, string, string];
  correctAnswer: string;
  hasImage?: boolean;
  latex?: string;
};

type ExamPaperSource = {
  examName: string;
  durationSeconds: number;
  questionCount: number;
  subjectTabs: SubjectKey[];
  subjects: Record<SubjectKey, QuestionTemplate[]>;
};

type TestPaperPayload = Record<ExamType, ExamPaperSource>;

export type TestPaper = {
  examName: string;
  durationSeconds: number;
  questionCount: number;
  subjectTabs: SubjectKey[];
  subjects: Record<SubjectKey, ExamQuestion[]>;
};

function buildSubjectQuestions(subject: SubjectKey, templates: QuestionTemplate[], totalQuestions: number) {
  return Array.from({ length: totalQuestions }, (_, index) => {
    const template = templates[index % templates.length];
    return {
      id: index + 1,
      subject,
      question:
        index < templates.length
          ? template.stem
          : `${template.stem} [Question ${index + 1} variant]`,
      options: template.options,
      correctAnswer: template.correctAnswer,
      hasImage: template.hasImage,
      latex: template.latex,
    };
  });
}

function buildPaper(source: ExamPaperSource): TestPaper {
  const subjects = Object.entries(source.subjects).reduce(
    (accumulator, [subjectName, templates]) => ({
      ...accumulator,
      [subjectName]: buildSubjectQuestions(subjectName as SubjectKey, templates, source.questionCount),
    }),
    {} as Record<SubjectKey, ExamQuestion[]>,
  );

  return {
    examName: source.examName,
    durationSeconds: source.durationSeconds,
    questionCount: source.questionCount,
    subjectTabs: source.subjectTabs,
    subjects,
  };
}

export function useTest(examType: ExamType) {
  const [paper, setPaper] = useState<TestPaper | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadPaper = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("/data/test-engine-paper.json");
        if (!response.ok) {
          throw new Error("Unable to load test paper data.");
        }

        const payload = (await response.json()) as TestPaperPayload;
        const nextPaper = buildPaper(payload[examType]);

        if (isMounted) {
          setPaper(nextPaper);
        }
      } catch (loadError) {
        if (isMounted) {
          setError(loadError instanceof Error ? loadError.message : "Failed to fetch exam data.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    const timeoutId = window.setTimeout(loadPaper, 180);

    return () => {
      isMounted = false;
      window.clearTimeout(timeoutId);
    };
  }, [examType]);

  return useMemo(
    () => ({
      paper,
      isLoading,
      error,
    }),
    [paper, isLoading, error],
  );
}
