import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

interface AddButtonProps {
  linkTo?: string;
  btnSize: string;
  customStyles?: string;
  onClick?: () => void;
}

export const AddButton = ({ linkTo, btnSize, customStyles = '', onClick }: AddButtonProps) => {
  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={`p-2 rounded-lg bg-dp-neon-green text-white hover:bg-green-300 dark:bg-neon-green dark:text-slate-300 transition-colors ${customStyles}`}
      >
        <Plus className={btnSize} />
      </button>
    );
  }
  return (
    <Link
      to={linkTo ? `/${linkTo}` : '#'}
      className={`p-2 rounded-lg bg-dp-neon-green text-white hover:bg-green-300 dark:bg-neon-green dark:text-slate-300 transition-colors ${customStyles}`}
    >
      <Plus className={btnSize} />
    </Link>
  );
};