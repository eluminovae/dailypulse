interface ButtonProps {
  text: string;
  variant?: 'primary' | 'ghost';
  handleClick: () => void
}

const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-dp-neon-green text-white',
  ghost: 'bg-transparent text-slate-700 dark:text-slate-300 hover:bg-dp-neon-green/5 active:bg-dp-neon-green active:text-white',
};

export const Button = ({text, variant = 'ghost', handleClick}: ButtonProps) => {
  return (
    <button 
      className={`flex self-center py-1 px-3 rounded-lg border-none focus:outline-none transition-colors duration-300 ease-in-out ${variantStyles[variant]}`}
      onClick={handleClick}
    >
      {text}
    </button>
  )
}