
import React from 'react';

interface HeaderProps {
  title: string;
  onUpdateTitle: (title: string) => void;
  position: string;
  scale: number;
}

const Header: React.FC<HeaderProps> = ({ 
  title, 
  onUpdateTitle, 
  position, 
  scale
}) => {
  return (
    <header className="relative w-full bg-[#FDF5E6] border-b border-stone-200/50 select-none">
      {/* Immagine Banner Statica */}
      <div className="relative w-full h-[500px] md:h-[750px] lg:h-[900px] overflow-hidden bg-[#FDF5E6]">
        <img 
          src="https://drive.google.com/thumbnail?id=1E_JiZuHeNxNKYR7x3vyeZVHowqdqWKv8&sz=w1000" 
          alt="Food Lover Banner" 
          draggable={false}
          style={{ 
            objectPosition: position,
            transform: `scale(${scale})`,
            transformOrigin: 'center center'
          }}
          className="w-full h-full object-cover pointer-events-none select-none"
        />
      </div>

      {/* Sezione Titolo Editabile */}
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 flex flex-col items-center justify-center">
        <div className="text-center flex flex-col items-center w-full">
          <h1 
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => onUpdateTitle(e.currentTarget.textContent || 'Food Lover')}
            className="text-6xl md:text-9xl text-[#5D4037] font-bold outline-none focus:ring-2 focus:ring-[#E67E22]/20 rounded-xl px-4 transition-all serif"
          >
            {title}
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
