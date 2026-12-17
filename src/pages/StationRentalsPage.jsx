import StationRentals from '../components/StationRentals';
import SEO from '../components/SEO';
function StationRentalsPage() {
  return (
    <>
      <SEO
        title="Weekly Barber Booth Rental & Commission Jobs | The Cut Studio"
        description="Choose weekly station rent or a high commission split at The Cut Studio. Fully furnished with hydraulic chairs, tall mirrors, washer/dryer & breakroom. Apply now!"
        canonical="https://thecutstudio.net/rentals"
      />
      <StationRentals />
    </>
  );
}

export default StationRentalsPage;