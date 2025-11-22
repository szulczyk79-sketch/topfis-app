import React, { useState, useRef, useEffect } from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOverflowVisible, setIsOverflowVisible] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Allow overflow once the animation is complete
      const timer = setTimeout(() => {
        setIsOverflowVisible(true);
      }, 300); // Must match the transition duration
      return () => clearTimeout(timer);
    } else {
      // Hide overflow immediately when closing
      setIsOverflowVisible(false);
    }
  }, [isOpen]);

  return (
    <div className="border-b border-gray-700 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full py-4 text-left text-md font-semibold text-gray-200 hover:text-white transition"
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${title}`}
      >
        <span>{title}</span>
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        ref={contentRef}
        id={`accordion-content-${title}`}
        className={`transition-all duration-300 ease-in-out ${isOverflowVisible ? 'overflow-visible' : 'overflow-hidden'}`}
        style={{
            maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : '0px',
            opacity: isOpen ? 1 : 0
        }}
      >
        <div className="pb-4">{children}</div>
      </div>
    </div>
  );
};

export default Accordion;
