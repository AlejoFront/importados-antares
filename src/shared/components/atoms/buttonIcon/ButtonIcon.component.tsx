import React from 'react';
import './ButtonIcon.component.scss';

type ButtonIconProps = {
  onClick: () => void;
  icon?: string;
  iIcon?: any;
  text: string;
  classButton: string;
};

export const ButtonIcon: React.FC<ButtonIconProps> = ({
  onClick,
  text,
  icon,
  classButton,
  iIcon
}) => {

  const renderIcon = () => {
    if (iIcon) {
      const IconComponent = iIcon;
      return <IconComponent size={14} />;
    }

    if (icon) {
      return <img src={icon} alt="icon icon" />;
    }

    return null;
  };

  return (
    <button className={classButton} onClick={onClick}>
      {renderIcon()}
      <span>{text}</span>
    </button>
  );
};

export default ButtonIcon;