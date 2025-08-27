import React from 'react';
import './ButtonIcon.component.scss';
import { Item } from 'shared/components';

type ButtonIconProps = {
  onClick: () => void;
  icon?: string;
  iIcon: JSX.Element;
  text: string;
  classButton: string;
};

export const ButtonIcon: React.FC<ButtonIconProps> = ({ onClick, text, icon, classButton, iIcon }) => {
  console.log(iIcon)
  return (
    <button className={classButton} onClick={onClick}>
      {
        iIcon
          ? iIcon
          : <img src={icon} alt="icon icon" />
      }

      <span>{text}</span>
    </button>
  );
};

export default ButtonIcon;
