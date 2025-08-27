import { FC, MouseEventHandler } from 'react';
import './image.component.scss';
interface Props {
    src: string | undefined;
    alt: string;
    classNameFigure?: string;
    classNameImg?: string;
    onClick?: MouseEventHandler<HTMLImageElement>;
}
export const Image: FC<Props> = ({ src, alt, classNameImg, classNameFigure, onClick }) => {
    return (
        <figure className={classNameFigure}>
            <img
                src={src}
                alt={alt}
                className={classNameImg}
                onClick={onClick}
            />
        </figure>
    )
}

export default Image