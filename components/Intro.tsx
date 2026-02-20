
import React from 'react';

interface IntroProps {
  title: string;
  text: string;
  onUpdateTitle: (title: string) => void;
  onUpdateText: (text: string) => void;
}

const Intro: React.FC<IntroProps> = ({ title, text, onUpdateTitle, onUpdateText }) => {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16 text-center">
      <h2 
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => onUpdateTitle(e.currentTarget.textContent || '')}
        className="text-3xl md:text-4xl mb-8 text-[#5D4037] outline-none focus:ring-2 focus:ring-[#E67E22]/20 rounded-lg px-2 inline-block cursor-text"
      >
        {title}
      </h2>
      <div className="text-lg text-gray-700 leading-relaxed font-light">
        <div
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => onUpdateText(e.currentTarget.innerText || '')}
          className="w-full bg-transparent border-none focus:ring-2 focus:ring-[#E67E22]/20 rounded-xl p-4 text-center outline-none transition-all whitespace-pre-wrap cursor-text"
        >
          {text}
        </div>
      </div>
    </section>
  );
};

export default Intro;
