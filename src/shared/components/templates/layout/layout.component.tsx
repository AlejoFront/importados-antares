import { FC, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Category } from 'core/domain/entities';
import { Image, ItemMenu, ItemLink, FloatingButton } from 'shared/components';
import { buildMenuByAuthenticated } from 'shared/utils';
import { useAppSelector } from 'store/hooks';
import { selectAuthInfo, selectMenuInfo } from 'store/slices';
import { useAuth } from 'hooks';
import LogoTipo from 'shared/assets/img/antares_logo.webp';
import { Menu } from 'lucide-react';
import './layout.component.scss';

interface Props {
  children: React.ReactNode;
  headerTitle: string;
  isAside?: boolean;
}

export const Layout: FC<Props> = ({ children, isAside = true }) => {
  const { pathname } = useLocation();
  const { deleteSession } = useAuth({ init: false });
  const navigate = useNavigate();
  const menu = useAppSelector(selectMenuInfo) || [];
  const { isAuthenticated } = useAppSelector(selectAuthInfo);

  const [menuOpen, setMenuOpen] = useState(false);

  const onActive = (item: Category): string => {
    if (!item.path) return '';
    const absolutePath = item.path.startsWith('/') ? item.path : `/${item.path}`;
    return pathname === absolutePath ? isAuthenticated ? 'active active--no-underline' : 'active' : '';
  };
  return (
    <main
      className={`layout__container ${!isAside ? 'layout__container--no_aside' : ''
        }`}
    >
      <header className="layout__header">
        <button
          className="layout__header__toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu size={22} />
        </button>

        <Image
          src={LogoTipo}
          classNameFigure="layout__header__figure"
          classNameImg="layout__header__img"
          alt="antates"
          width="104"
          height="40"
          loading='eager'
        />

        {!isAuthenticated && (
          <ul className={`menu ${menuOpen ? 'open' : ''}`}>
            <li className="menu__item">
              <ItemLink path="/" to="/" >
                Inicio
              </ItemLink>
            </li>
            <li className="menu__item">
              <ItemLink path="/about-me" to="/about-me">
                Nosotros
              </ItemLink>
            </li>
            <li className="menu__item">
              <ItemLink
                path="/clients-alliances"
                to="/clients-alliances"

              >
                Alianzas & Clientes
              </ItemLink>
            </li>
            {/* <li className="menu__item menu__item--select">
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
            </li> */}
          </ul>
        )}
      </header>

      {isAside && pathname !== '/auth/login' && (
        <aside
          className={`layout__aside ${!isAuthenticated ? 'layout__aside--auto' : ''
            }`}
        >
          {buildMenuByAuthenticated(menu, isAuthenticated).map(
            (item: any, index) => {
              return (
                <ItemMenu
                  key={index}
                  iconClass={item.iconClass}
                  className={onActive(item)}
                  name={item.name}
                  isToggle={false}
                  onClick={() => {
                    if (item.url && !isAuthenticated) {
                      window.open(item.url, item.target || '_blank')
                      return;
                    }
                    navigate(`/${item.path}`)
                  }}
                />
              )
            }
          )}
          {isAuthenticated && (
            <LogOut onClick={deleteSession} className='hover layout__aside--last_child' />

          )}
        </aside>
      )}

      <div className="layout__dashboard">
        <div className="layout__dashboard__body">{children}</div>
      </div>
      {
        !isAuthenticated &&
        <FloatingButton
          icon={FaWhatsapp}
          alt="Contact on WhatsApp"
          ariaLabel="WhatsApp floating button"
          onClick={() => {
            window.open("https://wa.me/573046587690?text=Hola , estoy interesado en obtener más información.", "_blank");
          }}
        />
      }

    </main>
  );
};
