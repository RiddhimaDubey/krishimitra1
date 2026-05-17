import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import ROICalculator from '../components/ROICalculator/ROICalculator';
import './ROICalculatorPage.css';

const ROICalculatorPage = () => {
  return (
    <div className="roi-page">
      <Navbar />
      <main className="roi-main">
        <ROICalculator />
      </main>
      <Footer />
    </div>
  );
};

export default ROICalculatorPage;
