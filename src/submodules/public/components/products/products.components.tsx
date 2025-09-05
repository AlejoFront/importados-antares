import { Image, Text, ButtonIcon } from 'shared/components';
import { useProducts } from 'submodules/public/hooks'
import './products.components.scss';
export const Products = () => {
    const { products, buildTextInventory, sendWhatsAPP } = useProducts();
    return (
        <section
            className='products'
        >
            {
                products.map((product, index) => (
                    <div className="item" key={index}>
                        <Image
                            classNameFigure='figure'
                            classNameImg='img'
                            src={product.images.principal}
                            alt='silla'
                        />
                        <Text component='span' className='name' text={product.name} />
                        <Text component='span' className='price' text={product.price} />

                        <section className='color__container'>
                            {
                                product.colors.map((color, index) => (
                                    <Text key={index} component='span' className='color__item' style={{ background: color }} />
                                ))
                            }
                        </section>
                        <Text
                            component='span'
                            className='inventory'
                            style={{ color: buildTextInventory(product.inventory).color }}
                            text={buildTextInventory(product.inventory).text} />
                        <section className='buttons'>
                            <ButtonIcon
                                iIcon={<i className="fas fa-eye"></i>}
                                onClick={() => { }}
                                classButton='btn btn-more-info'
                                text='Mas detalles'
                            />
                            <ButtonIcon
                                iIcon={<i className="fab fa-whatsapp"></i>}
                                onClick={() => sendWhatsAPP(product)}
                                classButton='btn btn-whatsApp'
                                text='Mas Información'
                            />
                        </section>
                    </div>

                ))
            }
        </section>
    )
}

export default Products