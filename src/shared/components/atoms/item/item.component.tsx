import { FC, ReactNode } from 'react'
import './item.component.scss'
interface IProps {
    text?: string;
    title?: string;
    className?: string;
    children?: ReactNode | ReactNode[];
    handleClick?: any;
}
export const Item: FC<IProps> = ({ children, className, text, title, handleClick }) => {
    return (
        <i onClick={handleClick} title={title} className={className}>{children ? children : text}</i>
    )
}

export default Item