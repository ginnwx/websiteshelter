import './App.css';
import Header from './components/Header';
import MainContent from './components/Maincontent';
import Footer from './components/Footer';
import PetsList from './components/PetList';
import NeededItems from './components/NeededItems';




function App() {
  return (
    <>
      <Header />
      <MainContent/>
      <PetsList/>
      <NeededItems/>
      <Footer />
    </>
  );
}

export default App;
