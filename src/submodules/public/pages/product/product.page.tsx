import { useEffect } from 'react';
import { Combo, ImageSliders } from 'submodules/public/components';
import { ButtonIcon, ItemLink, Text } from 'shared/components';
import { Layout } from 'shared/components/templates';
import { formatCurrency } from 'shared/utils';
import { useProducts } from 'submodules/public/hooks'
import './product.page.scss';
import { useParams } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
export const ProductPage = () => {
    const { id } = useParams();
    const { sendWhatsAPP, searchProductById, productById } = useProducts();
    useEffect(() => {
        searchProductById(id!);
        // eslint-disable-next-line
    }, [id]);

    return (
        <Layout headerTitle='Antares' isAside={false}>
            <div className="container">
                <ItemLink path='/' to='/' className='icon fas fa-arrow-left' />
                <section className='container__product' >
                    <article className="slide">
                        <ImageSliders images={productById?.gallery!} />
                    </article>
                    <article className='description' >
                        <Text className='description__title' component='p' text='Descripción' />
                        <p className='description__text' dangerouslySetInnerHTML={{ __html: productById?.description! }} />
                    </article>
                    <article className='details'>
                        <Text className='detail__title' component='h2' text={productById?.name} />
                        <section className='details__container'>
                            <ButtonIcon
                                iIcon={FaWhatsapp}
                                onClick={() => sendWhatsAPP(productById)}
                                classButton='btn btn-whatsApp'
                                text='Contactenos'
                            />
                            <Text className='detail__price' component='span' text={formatCurrency(productById?.price || '')} />
                        </section>
                        <Text className='detail__colors' component='span' text='Colores' />
                        <section className='detail__colors-container'>
                            {
                                productById?.colors.map((color, index) => (
                                    <Text key={index} component='span' className='detail__colors__item' style={{ background: color }} />
                                ))
                            }
                        </section>
                        <hr />
                        <Text className='detail__combo' component='span' text='Combos' />
                        <Combo combos={productById?.combos} />
                        <hr />

                    </article>
                </section>
            </div>
        </Layout>
    )
}

export default ProductPage