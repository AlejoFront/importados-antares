import { Layout } from 'shared/components/templates';
import { clients, alliances } from 'shared/data';
import { FaFacebookSquare, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import './clients-alliances.page.scss';

const ClientsAlliancesMePage = () => {
  return (
    <Layout headerTitle="Clientes y alianzas">
      <div className="clients-alliances">
        {/* HERO */}
        <section className="clients-alliances__hero">
          <h1>Clientes y Alianzas</h1>
          <p>
            Impulsamos el crecimiento de nuestros clientes y fortalecemos nuestras alianzas estratégicas.
          </p>
        </section>

        <section className="clients-alliances__grid">
          {/* CLIENTES */}
          <div className="block">
            <h2>Clientes</h2>
            <div className="clients">
              {clients.map((c, i) => (
                <div key={i} className="client-card">
                  <img src={c.img} alt={c.name} />
                </div>
              ))}
            </div>
          </div>

          {/* ALIANZAS */}
          <div className="block">
            <h2>Alianzas</h2>
            <div className="alliances">
              {alliances.map((a, i) => (
                <article key={i} className="alliance-card">
                  {/* Imagen */}
                  {a.image && (
                    <img
                      src={a.image}
                      alt={a.name}
                      className="alliance-card__img"
                      loading="lazy"
                    />
                  )}

                  {/* Contenido */}
                  <div className="alliance-card__content">
                    <h3>{a.name}</h3>
                    <h4>{a.slogan}</h4>
                    <p>{a.description}</p>

                    {/* Redes sociales */}
                    <div className="socials">
                      {a.socials.facebook && (
                        <a
                          href={a.socials.facebook}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaFacebookSquare size={20} />
                        </a>
                      )}
                      {a.socials.instagram && (
                        <a
                          href={a.socials.instagram}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaInstagram size={20} />
                        </a>
                      )}
                      {a.socials.whatssap && (
                        <a
                          href={a.socials.whatssap}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FaWhatsapp size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default ClientsAlliancesMePage;
