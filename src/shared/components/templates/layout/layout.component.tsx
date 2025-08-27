import { FC, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ICategory } from 'shared/db/model';
import { Image, Item, ItemMenu } from 'shared/components';
import { buildMenuByAuthenticated } from 'shared/utils';
import { useAppSelector } from 'store/hooks';
import { selectMenuInfo } from 'store/slices';
import LogoTipo from 'shared/assets/img/logotipo.png';
import './layout.component.scss';

interface Props {
  children: React.ReactNode;
  headerTitle: string;
  isAside?: boolean;
}

export const Layout: FC<Props> = ({ children, isAside = true }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const menu = useAppSelector(selectMenuInfo) || [];
  const [isToggle, setIsToggle] = useState(false);

  const onActive = (item: ICategory): string => {
    const absolutePath = item.path.startsWith("/") ? item.path : `/${item.path}`;

    return pathname === absolutePath ? 'active' : '';
  }



  return (
    <main className={`layout__container ${isToggle ? 'layout__container--xl' : ''} ${!isAside ? 'layout__container--no_aside' : ''}`}>
      <header className="layout__header">
        <Image
          src={LogoTipo}
          classNameFigure='layout__header__figure'
          classNameImg='layout__header__img'
          alt='antates'
        />
      </header>
      {
        isAside
        && (
          <aside className="layout__aside " >
            <Item
              handleClick={() => setIsToggle(!isToggle)}
              className={`fas ${isToggle ? 'fa-outdent' : 'fa-bars'} hover mb-3`}
            />

            {
              buildMenuByAuthenticated(menu, true).map((item, index) => (
                <ItemMenu
                  key={index}
                  iconClass={item.iconClass}
                  className={onActive(item)}
                  name={item.name}
                  isToggle={isToggle}
                  onClick={() => navigate(`/${item.path}` ?? "/")}
                />
              ))
            }


          </aside>
        )
      }
      <div className="layout__dashboard">
        <div className="layout__dashboard__body">{children}</div>
      </div>
    </main>
  );
};
