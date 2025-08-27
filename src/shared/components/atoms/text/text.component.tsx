import { CSSProperties, FC } from 'react'
import './text.component.scss'
interface Props {
    text?: string | number | any;
    className?: string;
    component: IText;
    style?: CSSProperties;
}
type IText = 'p' | 'span' | 'i' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export const Text: FC<Props> = ({ className = 'title', text, component, style }) => {
    return (
        component === 'p' ?
            <p className={className} style={style}>{text}</p>
            : component === 'span' ?
                <span style={style} className={className}>{text} &nbsp;</span>
                : component === 'i' ?
                    <i className={className} style={style} />
                    : component === 'h1' ?
                        <h1 className={className} style={style}>{text}</h1>
                        : component === 'h2' ?
                            <h2 className={className} style={style}>{text}</h2>
                            : component === 'h3' ?
                                <h3 className={className} style={style}>{text}</h3>
                                : component === 'h4' ?
                                    <h4 className={className} style={style}>{text}</h4>
                                    : component === 'h5' ?
                                        <h5 className={className} style={style}>{text}</h5>
                                        : component === 'h6' ?
                                            <h6 className={className} style={style}>{text}</h6>
                                            : null
    )
}
