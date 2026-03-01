import { FC } from 'react';
import * as FaIcons from "react-icons/fa";
import { Item, Label } from 'shared/components/atoms';
import './itemMenu.component.scss';
import { IconType } from 'react-icons';

interface IProps {
    className?: string;
    isToggle?: boolean;
    iconClass?: any;
    name: string;
    onClick?: () => void;
}

export const ItemMenu: FC<IProps> = ({ isToggle, iconClass, name, className = '', onClick }) => {

    const renderIcon = () => {
        const IconComponent = resolveIcon(iconClass);

        if (IconComponent) {
            return <IconComponent />;
        }

        <Item
            className={iconClass}
            title={name}
            handleClick={onClick}
        />
    };
    const resolveIcon = (iconClass?: string): IconType | null => {
        if (!iconClass) return null;

        const match = iconClass.match(/<(\w+)/);
        const iconName = match ? match[1] : iconClass;

        return (
            (FaIcons as Record<string, IconType>)[iconName] ||
            null
        );
    };
    return (
        <div className={`item-menu ${!isToggle ? 'item-menu--sm' : ''} ${className}`} onClick={onClick}>
            {renderIcon()}
            <Label
                className={`item-menu__label ${!isToggle ? 'item-menu__label--sm' : ''}`}
                text={name} />
        </div>
    )
}

export default ItemMenu