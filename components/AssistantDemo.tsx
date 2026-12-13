"use client";
import { useState } from "react";
import { ArrowRightIcon, SparkleIcon } from "./Icons";

const support = [
  {
    question: "When are you open?",
    match: /hours|open|close|weekend/i,
    answer:
      "The sample desk is open Monday to Friday, 9 am to 5 pm. Weekend requests wait for the next working day.",
  },
  {
    question: "How do I book?",
    match: /book|appointment|reserve/i,
    answer:
      "Send the workshop topic, group size and preferred dates. A coordinator checks availability before confirming a session.",
  },
  {
    question: "Can I change my session?",
    match: /change|reschedule|cancel/i,
    answer:
      "Ask the coordinator to change your session at least two working days in advance. Include your original session date.",
  },
];
const documentFacts = [
  {
    question: "Who approves purchases?",
    match: /approv|manager|permission/i,
    answer:
      "§1 · Approval. A team lead must approve a purchase before an order is placed.",
  },
  {
    question: "Which receipt do I keep?",
    match: /receipt|invoice|proof/i,
    answer:
      "§2 · Receipts. Keep the itemised receipt with the purchase request.",
  },
  {
    question: "When do I submit?",
    match: /when|deadline|submit|days/i,
    answer:
      "§3 · Filing. Submit the completed record within five working days of purchase.",
  },
];
export default function AssistantDemo({
  documentMode = false,
}: {
  documentMode?: boolean;
}) {
  const facts = documentMode ? documentFacts : support;
  const [question, setQuestion] = useState("");
  const [exchange, setExchange] = useState({
    question: facts[0].question,
    answer: facts[0].answer,
  });
  function ask(value: string) {
    if (!value.trim()) return;
    const matched =
      facts.find((item) => item.question === value) ||
      [...facts].reverse().find((item) => item.match.test(value));
    setExchange({
      question: value.trim(),
      answer:
        matched?.answer ||
        (documentMode
          ? "The sample policy does not answer that question. Ask the policy owner to clarify."
          : "The sample desk has no approved answer for that. A coordinator would need to review your request."),
    });
    setQuestion("");
  }
  return (
    <div className="assistant-demo">
      {documentMode && (
        <details className="policy-source">
          <summary>Read the sample purchasing policy</summary>
          {documentFacts.map((fact) => (
            <p key={fact.question}>{fact.answer}</p>
          ))}
        </details>
      )}
      <div className="chat-log" aria-live="polite">
        <div className="visitor-bubble">{exchange.question}</div>
        <div className="answer-bubble">
          <SparkleIcon size={19} />
          <p>{exchange.answer}</p>
        </div>
      </div>
      <div className="demo-prompts">
        {facts.map((fact) => (
          <button
            className="demo-chip"
            key={fact.question}
            onClick={() => ask(fact.question)}
          >
            {fact.question}
          </button>
        ))}
      </div>
      <form
        className="ask-form"
        onSubmit={(event) => {
          event.preventDefault();
          ask(question);
        }}
      >
        <input
          aria-label={
            documentMode
              ? "Ask about the sample policy"
              : "Ask the sample support desk"
          }
          placeholder="Type a sample question…"
          value={question}
          required
          maxLength={240}
          onChange={(event) => setQuestion(event.target.value)}
        />
        <button
          className="btn-primary"
          disabled={!question.trim()}
          aria-label="Ask question"
        >
          <ArrowRightIcon />
        </button>
      </form>
    </div>
  );
}
