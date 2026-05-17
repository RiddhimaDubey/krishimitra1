import Navbar from '../components/Navbar/Navbar';
import FertilizerInput from '../components/FertilizerInput';
import Footer from '../components/Footer/Footer';
import './Fertilizer.css';

const Fertilizer = () => {
  return (
    <div className="fertilizer-page">
      <Navbar />
      <main className="fertilizer-main">
        <FertilizerInput />
      </main>
      <Footer />
    </div>
  );
};

export default Fertilizer;
