
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';

import Home from './pages/Home';
import StationRentalsPage from './pages/StationRentalsPage';
import Locations from './pages/Locations';
import Aubrey from './pages/Aubrey';
import LittleElm from './pages/LittleElm';
import Seagoville from './pages/Seagoville';
import Amenities from './pages/Amenities';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rentals" element={<StationRentalsPage />} />

          <Route path="/locations" element={<Locations />} />
          <Route path="/locations/aubrey" element={<Aubrey />} />
          <Route path="/locations/little-elm" element={<LittleElm />} />
          <Route path="/locations/seagoville" element={<Seagoville />} />

          <Route path="/amenities" element={<Amenities />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <ScrollToTop />
    </BrowserRouter>
  );
}

export default App;
