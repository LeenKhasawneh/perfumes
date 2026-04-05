import Navbar from "@/Components/Navbar/Navbar.jsx";
import Hero from "@/Components/Hero/Hero.jsx";
import About from "../../Components/About/About";
import MenuList from "../../Components/Menu/MenuList";

function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>
      <MenuList/>
      

    </>
  );
}

export default LandingPage;
