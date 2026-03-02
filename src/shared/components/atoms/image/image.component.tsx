import { CSSProperties, FC, MouseEventHandler, useMemo } from 'react';
import './image.component.scss';

interface Props {
    src: string | undefined;
    alt: string;
    fetchPriority?: "high" | "low" | "auto" | undefined;
    classNameFigure?: string;
    classNameImg?: string;
    width?: string | number | undefined;
    height?: string | number | undefined;
    onClick?: MouseEventHandler<HTMLImageElement>;
    type?: 'jpeg' | 'png' | 'gif' | 'webp';
    style?: CSSProperties;
    loading?: "eager" | "lazy" | undefined;
    decoding?: "auto" | "async" | "sync" | undefined
}

export const Image: FC<Props> = ({
    src,
    alt,
    classNameImg,
    classNameFigure,
    onClick,
    type = 'jpeg',
    fetchPriority,
    width,
    height,
    style,
    loading,
    decoding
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

                width={width}
                height={height}
                style={style}
                loading={loading}
                decoding={decoding}
                {...({ fetchpriority: fetchPriority } as any)}
            />
        </figure>
    );
};


export default Image;
