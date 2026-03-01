import { FC } from 'react';
import './floating-button.styles.scss';

export interface FloatingButtonProps {
    icon: React.ReactNode | any;
    onClick: () => void;
    alt?: string;
    className?: string;
    style?: React.CSSProperties;
    size?: number; // px
    backgroundColor?: string;
    ariaLabel?: string;
}

export const FloatingButton: FC<FloatingButtonProps> = ({
    icon,
    onClick,
    alt,
    className = "",
    style,
    size = 40,
    backgroundColor = "#FFFFFF",
    ariaLabel,
}) => {

    const renderIcon = () => {
        if (typeof icon === 'function') {
            const IconComponent = icon as | any;
            return <IconComponent size={size * 0.6} />;
        }

        return icon;
    };
    return (
        <button
            type="button"
            className={`floating-button ${className}`}
            onClick={onClick}
            aria-label={ariaLabel || alt}
            title={alt}
            style={{
                width: size,
                height: size,
                backgroundColor,
                ...style,
            }}
        >
            {renderIcon()}
        </button>
    );
};

export default FloatingButton;
