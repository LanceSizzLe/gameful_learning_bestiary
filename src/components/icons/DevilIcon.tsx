interface DevilIconProps {
  className?: string;
}

export const DevilIcon = ({ className = "w-6 h-6" }: DevilIconProps) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      className={className}
    >
      {/* Horns */}
      <path d="M4 2 L6 8" />
      <path d="M20 2 L18 8" />
      
      {/* Head outline */}
      <circle cx="12" cy="13" r="7" />
      
      {/* Eyes */}
      <path d="M9 11 L10 12 L9 13" />
      <path d="M15 11 L14 12 L15 13" />
      
      {/* Mouth/grin */}
      <path d="M8 16 Q12 19 16 16" />
      
      {/* Fangs */}
      <path d="M10 16 L10 17.5" />
      <path d="M14 16 L14 17.5" />
    </svg>
  );
};