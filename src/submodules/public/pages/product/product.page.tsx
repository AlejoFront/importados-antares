import { Combo, ImageSliders } from 'submodules/public/components';
import { ButtonIcon, ItemLink, Text } from 'shared/components';
import { Layout } from 'shared/components/templates';
import { useProducts } from 'submodules/public/hooks'
import './product.page.scss';

export const ProductPage = () => {
    const { products, sendWhatsAPP } = useProducts();
    const productImages = [
        "https://www.boxbit.com.co/cdn/shop/files/01cc10f6-8839-4171-bf78-f28ab6414d1d-art-berlin-medidas.jpg",
        "https://www.boxbit.com.co/cdn/shop/files/eaa8fd11-a0d5-4c42-96a3-82d15bf72a5f-21.jpg",
        "https://www.boxbit.com.co/cdn/shop/files/16d4ccfc-3f01-4b1d-9741-7404e4a9d04d-art-berlin-4.jpg",
        "https://www.boxbit.com.co/cdn/shop/files/eaa8fd11-a0d5-4c42-96a3-82d15bf72a5f-21.jpg",
        "https://www.boxbit.com.co/cdn/shop/files/939fccc2-710a-48ca-b701-ad57d80221e5-art-berlin-2.jpg",
        "https://www.boxbit.com.co/cdn/shop/files/01cc10f6-8839-4171-bf78-f28ab6414d1d-art-berlin-medidas.jpg",
    ];
    return (
        <Layout headerTitle='Antares' isAside={false}>
            <div className="container">
                <ItemLink path='/' to='/' className='icon fas fa-arrow-left' />
                <section className='container__product' >
                    <article className="slide">
                        <ImageSliders images={productImages} />
                    </article>
                    <article className='description' >
                        <Text className='description__title' component='p' text='Descripción' />
                        <p className='description__text'>
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore asperiores fugiat suscipit natus vitae sunt quaerat illum ipsam dolorem ab, totam iure cumque consectetur dolores exercitationem nihil molestiae culpa facere.
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore asperiores fugiat suscipit natus vitae sunt quaerat illum ipsam dolorem ab, totam iure cumque consectetur dolores exercitationem nihil molestiae culpa facere.
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore asperiores fugiat suscipit natus vitae sunt quaerat illum ipsam dolorem ab, totam iure cumque consectetur dolores exercitationem nihil molestiae culpa facere.
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore asperiores fugiat suscipit natus vitae sunt quaerat illum ipsam dolorem ab, totam iure cumque consectetur dolores exercitationem nihil molestiae culpa facere.
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore asperiores fugiat suscipit natus vitae sunt quaerat illum ipsam dolorem ab, totam iure cumque consectetur dolores exercitationem nihil molestiae culpa facere.
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore asperiores fugiat suscipit natus vitae sunt quaerat illum ipsam dolorem ab, totam iure cumque consectetur dolores exercitationem nihil molestiae culpa facere.
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore asperiores fugiat suscipit natus vitae sunt quaerat illum ipsam dolorem ab, totam iure cumque consectetur dolores exercitationem nihil molestiae culpa facere.
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore asperiores fugiat suscipit natus vitae sunt quaerat illum ipsam dolorem ab, totam iure cumque consectetur dolores exercitationem nihil molestiae culpa facere.
                        </p>
                    </article>
                    <article className='details'>
                        <Text className='detail__title' component='h2' text='SILLA SOLNA AZUL PETRÓLEO' />
                        <section className='details__container'>
                            <ButtonIcon
                                iIcon={<i className="fab fa-whatsapp"></i>}
                                onClick={() => sendWhatsAPP('product')}
                                classButton='btn btn-whatsApp'
                                text='Contactenos'
                            />
                            <Text className='detail__price' component='span' text='$150.000' />
                            <Text className='detail__tax' component='span' text='Impuestos incluidos.' />
                        </section>
                        <hr />
                        <Text className='detail__combo' component='span' text='Combos' />
                        <Combo image={productImages} />
                        <hr />
                        <Text className='detail__colors' component='span' text='Colores' />
                        <section className='detail__colors-container'>
                            {
                                products[0].colors.map((color, index) => (
                                    <Text key={index} component='span' className='detail__colors__item' style={{ background: color }} />
                                ))
                            }
                        </section>
                    </article>
                </section>
            </div>
        </Layout>
    )
}

export default ProductPage