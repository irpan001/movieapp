export interface ButtonProps {
  title: string;
  color?: 'red' | 'grey';
  iconSrc?: string;
  onClick?: () => void;
  className?: string;
}