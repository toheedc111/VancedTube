import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <button 
        className="w-full p-6 text-left flex items-center justify-between hover:bg-accent/50 transition-colors"
        onClick={toggleOpen}
        data-testid={`faq-question-${question.toLowerCase().replace(/\s+/g, '-').replace(/[?]/g, '')}`}
      >
        <span className="text-lg font-medium pr-4">{question}</span>
        <ChevronDown 
          className={`w-5 h-5 text-muted-foreground transition-transform flex-shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>
      
      {isOpen && (
        <div className="px-6 pb-6 border-t border-border">
          <div className="pt-4">
            <p className="text-muted-foreground leading-relaxed">{answer}</p>
          </div>
        </div>
      )}
    </div>
  );
}
