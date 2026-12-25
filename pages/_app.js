import "../styles/globals.css";
import Layout from "../components/Layout";
import { useRouter } from "next/router";
import { AuthProvider } from "../components/AuthContext";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  return (
    <AuthProvider>
      <Layout>
        <div key={router.asPath} className="page-enter"><Component {...pageProps} /></div>
      </Layout>
    </AuthProvider>
  );
}
