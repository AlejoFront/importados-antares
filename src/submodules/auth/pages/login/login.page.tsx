import { useAuth } from 'hooks';
import { FormBuilder } from 'shared/components';
import { Layout } from 'shared/components/templates';
import './login.page.scss';

export const LoginPage = () => {
  const { createSession } = useAuth({ init: false });


  return (
    <Layout headerTitle="login" isAside={false}>
      <div className='login'>
        <h2>Login</h2>
        <FormBuilder
          className='login__form'
          submitText={'Iniciar sesión'}
          initialData={{}}
          onSubmit={createSession}
          fields={[
            { name: 'email', label: 'Email', type: 'email', placeholder: 'Ej: correo@gmail.com', required: true },
            { name: 'password', label: 'Password', type: 'password', placeholder: 'Ej:******', required: true },
          ]}
        />
      </div>
    </Layout>
  );
};

export default LoginPage;
