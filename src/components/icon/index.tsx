import ChevronLeft from '_assets/icons/chevron-left.svg?react';
import Github from '_assets/icons/github.svg?react';
import Itchio from '_assets/icons/itchio.svg?react';
import Linkedin from '_assets/icons/linkedin.svg?react';
import Mail from '_assets/icons/mail.svg?react';

import './style.css';

const icons = {
  'chevron-left': ChevronLeft,
  github: Github,
  itchio: Itchio,
  linkedin: Linkedin,
  mail: Mail,
};

interface Props {
  iconName: keyof typeof icons;
  size?: number;
  color?: string;
}

const Icon = ({ iconName, size = 24, color = 'currentColor' }: Props) => {
  const Svg = icons[iconName];
  return (
    <span className="icon-wrapper" style={{ width: size, height: size }}>
      <Svg aria-hidden style={{ width: size, height: size, fill: color }} />
    </span>
  );
};

export default Icon;
