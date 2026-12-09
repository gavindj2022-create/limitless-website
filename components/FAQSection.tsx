"use client";

import { useState } from "react";
import PlusIcon from "./icons/PlusIcon";
import { faqItems } from "@/content/faq";

const FAQ_DATA = faqItems.map(({ question, answer }) => ({ question, answer }));

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq">
      {FAQ_DATA.map((item, i) => (
        <div className={`faq-item${openIndex === i ? " open" : ""}`} key={i}>
          <button className="faq-q" onClick={() => toggle(i)}>
            {item.question}
            <span className="faq-toggle">
              <PlusIcon />
            </span>
          </button>
          <div className="faq-a">
            <div>
              <p>{item.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
