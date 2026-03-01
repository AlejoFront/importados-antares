
import { Layout } from 'shared/components/templates';
import './about-me.page.scss';

const AboutMePage = () => {
    return (
        <Layout headerTitle='Nosotros' >
            <div className="about-company">
                <section className="about-company__hero">
                    <h1>Sobre Nosotros</h1>
                    <p>
                        empresa dedicada a la distribución de sillas y a la fabricación de
                        mobiliario metálico, ofreciendo productos resistentes, funcionales y de alta calidad.
                        Nuestro objetivo es brindar soluciones confiables para oficinas, instituciones educativas,
                        comercios y hogares, combinando diseño, innovación y durabilidad.
                    </p>
                </section>

                <section className="about-company__content">
                    <div className="about-company__block">
                        <h2>Nuestra Misión</h2>
                        <p>
                            Fabricar mobiliario metálico resistente y funcional,
                            y distribuir sillas de alta calidad que brinden soluciones prácticas a empresas,
                            instituciones y hogares, garantizando confianza, innovación y cumplimiento.
                        </p>
                    </div>

                    <div className="about-company__block">
                        <h2>Nuestra Visión</h2>
                        <p>
                            Ser en el futuro una empresa líder en el mercado nacional de mobiliario metálico y distribución
                            de sillas, reconocida por la calidad de sus productos, la innovación en sus diseños
                            y el excelente servicio al cliente.
                        </p>
                    </div>

                    <div className="about-company__block">
                        <h2>Valores</h2>
                        <ul>
                            <li>Calidad garantizada en cada producto.</li>
                            <li>Cumplimiento en tiempos de entrega.</li>
                            <li>Innovación en diseño y fabricación.</li>
                            <li>Responsabilidad en procesos y materiales.</li>
                            <li>Atención cercana y personalizada a cada cliente.</li>
                        </ul>
                    </div>
                    <div className="about-company__block">
                        <h2>Diferenciadores</h2>
                        <ul>
                            <li>Fabricación propia de mobiliario metálico.</li>
                            <li>Distribución de sillas de alta calidad.</li>
                            <li>IPersonalización de diseños según la necesidad del cliente.</li>
                            <li>Experiencia en proyectos para oficinas, instituciones y comercios.</li>
                            <li>Garantía y respaldo en todos los productos.</li>
                        </ul>
                    </div>
                </section>
            </div>
        </Layout>
    )
}

export default AboutMePage