import { Image, Text, ButtonIcon } from 'shared/components';
import { useProducts } from 'submodules/public/hooks'
import { formatCurrency } from 'shared/utils';
import { FaWhatsapp, FaEye } from 'react-icons/fa';
import './products.components.scss';
export const Products = () => {
    const { products, sendWhatsAPP, navigate } = useProducts();
    return (
        <section
            className='products'
        >
            {/* <label className='products__filter' htmlFor="filter">
                    Filtrar por:
                    <Select
                        menuPortalTarget={document.body}
                        styles={selectCustomStyles}
                        defaultValue={null}
                        isClearable
                        name="categories"
                        options={categories.map(
                            (c) => ({
                                value: c.id,
                                label: c.name,
                            })
                        )}
                        className="menu__item__select"
                        classNamePrefix="react-select"
                    />
                </label> */}
            <div className="products__container">
                {
                    products.map((product, index) => {
                        const isFirstVisible = index === 0;
                        return (
                            <div className="item" key={index}>
                                <Image
                                    classNameFigure='figure'
                                    classNameImg='img'
                                    src={product.principal}
                                    alt={product.name}
                                    width='240'
                                    height='240'
                                    loading={isFirstVisible ? "eager" : "lazy"}
                                    fetchPriority={isFirstVisible ? "high" : "auto"}
                                    decoding='async'
                                />
                                <Text component='span' className='name' text={product.name} />
                                <Text component='span' className='price' text={formatCurrency(product.price)} />

                                <section className='color__container'>
                                    {
                                        product.colors.map((color, index) => (
                                            <Text key={index} component='span' className='color__item' style={{ background: color }} />
                                        ))
                                    }
                                </section>
                                {/* <Text
                                component='span'
                                className='inventory'
                                style={{ color: buildTextInventory(parseInt(product.inventory)).color }}
                                text={buildTextInventory(parseInt(product.inventory)).text}
                            /> */}
                                <section className='buttons'>
                                    <ButtonIcon
                                        iIcon={FaEye}
                                        onClick={() => navigate?.(`/product/${product.id}`)}
                                        classButton='btn btn-more-info'
                                        text='Mas detalles'
                                    />
                                    <ButtonIcon
                                        iIcon={FaWhatsapp} //<i className="fab fa-whatsapp"></i>
                                        onClick={() => sendWhatsAPP(product)}
                                        classButton='btn btn-whatsApp'
                                        text='Mas Información'
                                    />
                                </section>
                            </div>

                        )
                    })
                }
            </div>
        </section>
    )
}



export default Products