import Head from "next/head";
import "../styles/globals.css";
import Layout from "../components/Layout";
import { useRouter } from "next/router";
import { AuthProvider } from "../components/AuthContext";
import { AudioProvider } from "../components/AudioProvider";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  return (
    <>
      <Head>
        <title>Quran App — কুরআন শিক্ষা</title>
        <meta name="description" content="Quran App: ধাপে ধাপে কুরআন পড়া শিখুন — কায়দা, আম্মা পারা ও সম্পূর্ণ কুরআন, বাংলা উচ্চারণ, অর্থ ও ক্বারীর অডিওসহ।" />
        <meta name="application-name" content="Quran App" />
        <meta property="og:title" content="Quran App — কুরআন শিক্ষা" />
        <meta property="og:description" content="Qaida → Amma Para → Full Quran, with Bangla pronunciation, meaning and real qari audio." />
        <meta property="og:type" content="website" />
      </Head>
      <AuthProvider>
      <AudioProvider>
        <Layout>
          <div key={router.asPath} className="page-enter"><Component {...pageProps} /></div>
        </Layout>
      </AudioProvider>
      </AuthProvider>
    </>
  );
}
