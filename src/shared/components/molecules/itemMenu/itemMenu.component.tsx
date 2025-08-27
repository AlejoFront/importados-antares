import { FC } from 'react';
import { Item, Label } from 'shared/components/atoms';
import './itemMenu.component.scss';

interface IProps {
    className?: string;
    isToggle?: boolean;
    iconClass: string;
    name: string;
    onClick?: () => void;
}

export const ItemMenu: FC<IProps> = ({ isToggle, iconClass, name, className = '', onClick }) => {
    return (
        <div className={`item-menu ${!isToggle ? 'item-menu--sm' : ''} ${className}`} onClick={onClick}>
            <Item
                className={iconClass}
                title={name}
                handleClick={onClick}
            />
            <Label
                className={`item-menu__label ${!isToggle ? 'item-menu__label--sm' : ''}`}
                text={name} />
        </div>
    )
}

export default ItemMenu