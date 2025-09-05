import { FC } from 'react';
import { Image, Text } from 'shared/components';
import './combo.component.scss';
interface ICombo {
    image: any[]
}

export const Combo: FC<ICombo> = ({ image }) => {
    return (

        <div className='combo' >
            {image.slice(0, 4).map((image, index) => (
                <section className='combo__item' key={index}>
                    <Image
                        src={image}
                        alt={image}
                        classNameFigure='combo__figure'
                        classNameImg='combo__img'
                    />
                    <Text component='span' className='inventory' text={`Unidad`} />
                    <Text component='span' className='price' text={`$150.000`} />
                </section>
            ))}
        </div>

    )
}

export default Combo