import { FC, MouseEventHandler, useMemo } from 'react';
import './image.component.scss';

interface Props {
    src: string | undefined;
    alt: string;
    classNameFigure?: string;
    classNameImg?: string;
    onClick?: MouseEventHandler<HTMLImageElement>;
    type?: 'jpeg' | 'png' | 'gif' | 'webp';
}

export const Image: FC<Props> = ({
    src,
    alt,
    classNameImg,
    classNameFigure,
    onClick,
    type = 'jpeg',
}) => {
    const finalSrc = useMemo(() => {
        if (!src) return '';

        if (src.startsWith('data:image')) {
            return src;
        }

        const looksLikeBase64 =
            !src.startsWith('http') &&
            (src.length > 100 || src.startsWith('/9j') || src.startsWith('iVBORw0'));

        if (looksLikeBase64) {
            return `data:image/${type};base64,${src}`;
        }

        return src;
    }, [src, type]);

    return (
        <figure className={classNameFigure}>
            <img
                src={finalSrc}
                alt={alt}
                className={classNameImg}
                onClick={onClick}
            />
        </figure>
    );
};

export default Image;
