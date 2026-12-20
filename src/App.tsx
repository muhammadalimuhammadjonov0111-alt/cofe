import "./App.css";
import Header from "./components/header/Header";
import CofeCards from "./components/bestOffer/CofeCards";
import Gallery from "./components/gallery/Gallery";
import FollowUs from "./components/followUs/FollowUs";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <div>
      <Header />
      <CofeCards />
      <Gallery />
      <FollowUs />
      <Footer />
    </div>
  );
}

export default App;