import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What company scales do you provide Virtual CFO advisory for?",
      answer: "We typically partner with growing startups, mid-sized enterprises, and multi-generational family businesses with annual turnovers ranging from ₹5Cr to ₹150Cr. Our fractional engagement plans are structured to supply senior board-level financial strategy without the overhead costs of a full-time executive."
    },
    {
      question: "How does Vanguard ensure corporate data security and cybersecurity?",
      answer: "We host client financial databases on ISO 27001 certified cloud servers with 256-bit SSL encryption. All internal CA staff operate under strict legal Non-Disclosure Agreements (NDAs), utilizing multi-factor authentication (MFA) and isolated secure terminals to prevent any external information leakages."
    },
    {
      question: "What is the typical timeline and prep needed for a Statutory Audit?",
      answer: "A standard statutory audit takes between 3 to 6 weeks depending on transaction volumes. We supply a structured digital checklist (covering trial balances, purchase journals, banking ledgers, and inventory counts) to let your team upload documentation securely prior to our team initiating CARO audit protocols."
    },
    {
      question: "Do you represent corporate clients in tax and GST disputes?",
      answer: "Yes. Our senior partners represent clients directly at the Income Tax Appellate Tribunal (ITAT), GST commissionerates, and before appellate authorities. We draft technical submissions, map out legal defense strategies, and manage responses to show-cause notices."
    },
    {
      question: "What are your fee engagement models for annual compliance retainers?",
      answer: "Our fees are structured transparently based on the service scope. For statutory audits, we quote fixed project rates. For Virtual CFO and monthly GST/tax compliance retainers, we offer tiered monthly structures tailored to your company's transaction volumes and reporting frequencies."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#f6f4ed] relative overflow-hidden">
      
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
            Information Center
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight">
            Frequently Asked <span className="italic font-light">Questions</span>
          </h2>
          <div className="w-12 h-[1px] bg-luxury-400 mx-auto mt-6" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-luxury-200/50 rounded-2xl overflow-hidden shadow-sm hover:border-luxury-300 transition-all duration-300"
              >
                {/* Header Toggle */}
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-6 cursor-pointer select-none"
                >
                  <span className="font-serif text-sm md:text-base font-semibold text-primary-950 pr-4 leading-snug">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-luxury-100/50 text-luxury-600 flex items-center justify-center shrink-0">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 md:px-8 pb-6 md:pb-8 text-xs md:text-sm text-primary-800/80 leading-relaxed font-light border-t border-luxury-100 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
