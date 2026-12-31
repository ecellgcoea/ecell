"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";

const questions = [
  {
    question: "What is E-Cell GCOEA?",
    answer:
      "E-Cell GCOEA is the Entrepreneurship Cell at Government College of Engineering, Amravati. It brings students together to explore entrepreneurship, innovation, and turning ideas into action.",
  },
  {
    question: "Who can join or participate?",
    answer:
      "Students interested in entrepreneurship and innovation are welcome to take part in E-Cell activities. Check the latest announcements for details about joining the team or participating in a specific event.",
  },
  {
    question: "Do I need a startup idea to get involved?",
    answer:
      "No. You can get involved to learn, meet other curious students, and explore entrepreneurship before you have an idea of your own.",
  },
  {
    question: "What kind of events does E-Cell organize?",
    answer:
      "E-Cell hosts experiences that help students learn about entrepreneurship and put ideas into practice, including Pitchers Game, E-Sammelan, and the National Entrepreneurship Challenge.",
  },
  {
    question: "How can I participate in an event?",
    answer:
      "Follow E-Cell GCOEA’s official social channels for upcoming events and registration details. Requirements and registration dates can vary by event.",
  },
  {
    question: "How can I collaborate with E-Cell GCOEA?",
    answer:
      "For collaborations, sponsorships, or other questions, use the email link on this page and tell us a little about what you have in mind.",
  },
];

export default function Faq() {
  const [expandedQuestions, setExpandedQuestions] = useState(
    () => new Set([0]),
  );

  function toggleQuestion(index: number) {
    setExpandedQuestions((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <section id="faq" className="bg-bg px-3 py-12 text-fg sm:px-6 sm:py-16">
      <div className="mx-auto grid w-full max-w-259 gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16 lg:gap-24">
        <Reveal>
          <header className="max-w-md">
            <h2 className="text-3xl leading-[1.1] font-medium tracking-tight sm:text-4xl lg:text-5xl">
              Questions we get asked
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Curious about E-Cell GCOEA, getting involved, or our events? Find
              answers to the things students ask us most.
            </p>
            <a
              href="mailto:ecell@gcoea.ac.in"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Still unsure? Email us <span aria-hidden="true">→</span>
            </a>
          </header>
        </Reveal>

        <Reveal delay={0.1} className="border-t border-line">
          {questions.map(({ question, answer }, index) => {
            const isExpanded = expandedQuestions.has(index);
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <Reveal key={question} delay={0.05 * index}>
                <article className="border-b border-line">
                  <h3>
                    <button
                      id={questionId}
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={answerId}
                      onClick={() => toggleQuestion(index)}
                      className="flex w-full items-center justify-between gap-5 py-5 text-left text-base font-medium sm:py-6 sm:text-lg"
                    >
                      <span>{question}</span>
                      <span
                        aria-hidden="true"
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-lg font-normal leading-none transition-colors ${
                          isExpanded ? "bg-fg text-bg" : ""
                        }`}
                      >
                        {isExpanded ? "−" : "+"}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    aria-hidden={!isExpanded}
                    className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                      isExpanded
                        ? "max-h-64 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="w-full pb-5 leading-relaxed text-muted sm:max-w-2xl sm:pb-6">
                      {answer}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
