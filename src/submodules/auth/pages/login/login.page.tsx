import { auth } from "config";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useAuth } from "hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Layout } from "shared/components/templates";
import "./login.page.scss";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { isLoading, setIsLoading, loginWithGoogle } = useAuth(navigate);

  const onLoginWithEmail = (data: { email: string; password: string }) => {
    setIsLoading(true);
    signInWithEmailAndPassword(auth, data.email, data.password)
      .catch((e) => console.log(e))
      .finally(() => setIsLoading(false));
  };

  if (isLoading) return <>Cargando.....</>;

  return (
    <Layout headerTitle="login">
      login
    </Layout>
  );
};

export default LoginPage;
