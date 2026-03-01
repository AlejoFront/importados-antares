import { FC } from 'react';
import { formatCurrency } from 'shared/utils';
import { Combo as ComboEntity } from 'core'
import { Image, Text } from 'shared/components';
import './combo.component.scss';
interface ICombo {
    combos?: ComboEntity[]
}

export const Combo: FC<ICombo> = ({ combos }) => {
    return (

        <div className='combo' >
            {
                combos &&
                combos.map((combo) => (
                    <section className='combo__item' key={combo.id}>
                        <Image
                            src={combo.gallery[0]}
                            alt={combo.name}
                            classNameFigure='combo__figure'
                            classNameImg='combo__img'
                        />
                        <Text component='span' className='inventory' text={combo.name} />
                        <Text component='span' className='price' text={formatCurrency(combo.totalPrice)} />
                    </section>
                ))
            }
        </div>

    )
}

export default Combo