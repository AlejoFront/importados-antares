import { FC } from 'react';
import './statCard.component.scss';

interface StatCardProps {
    title: string;
    value?: string | number;
    description?: string;
    children?: React.ReactNode;
}

export const StatCard: FC<StatCardProps> = ({ title, value, description, children }) => {
    return (
        <div className='stat-card'>
            <h3 className='stat-card__title'>{title}</h3>
            <p className='stat-card__value'>{value}</p>
            {description && <span className='stat-card__desc'>{description}</span>}
            {children && <div className="stat-card__content">{children}</div>}
        </div>
    );
};
