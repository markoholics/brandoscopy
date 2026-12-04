import Header from "@/components/Header";
import Roll from "@/components/Roll";
import Rule from "@/components/Rule";
import Practice from "@/components/Practice";
import Studio from "@/components/Studio";
import Introduction from "@/components/Introduction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Roll />
        <Rule />
        <Practice />
        <Studio />
        <Introduction />
      </main>
      <Footer />
    </>
  );
}
