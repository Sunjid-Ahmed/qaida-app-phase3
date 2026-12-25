import "../styles/globals.css";
import Layout from "../components/Layout";
import { useRouter } from "next/router";
import { AuthProvider } from "../components/AuthContext";
import { AudioProvider } from "../components/AudioProvider";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  return (
    <AuthProvider>
      <AudioProvider>
        <Layout>
          <div key={router.asPath} className="page-enter"><Component {...pageProps} /></div>
        </Layout>
      </AudioProvider>
    </AuthProvider>
  );
}
