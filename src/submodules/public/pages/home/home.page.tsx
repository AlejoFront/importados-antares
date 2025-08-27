import { Link } from 'react-router-dom';
import { Layout } from 'shared/components/templates';
import { Products } from 'submodules/public/components';
import { useLanguage } from 'shared/context';
import './home.page.scss';

export const HomePage = () => {
  const { language } = useLanguage();
  return (
    <Layout headerTitle='Antares'>
      <Products />
    </Layout>
  );
};

export default HomePage;
