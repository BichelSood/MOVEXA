import Nav from "@/components/Nav";
import PublicHome from "@/components/PublicHome";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Nav/>
      <PublicHome/>
      <Footer/>
    </div>
  );
}
