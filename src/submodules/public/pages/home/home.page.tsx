import { Layout } from 'shared/components/templates';
import { Products } from 'submodules/public/components';
import './home.page.scss';

export const HomePage = () => {
  return (
    <Layout headerTitle='Antares'>
      <Products />
    </Layout>
  );
};

export default HomePage;
