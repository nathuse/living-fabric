import { useParams } from "react-router-dom";
import SourcingJourney from "../components/SourcingJourney";

export default function Product() {
  const { id } = useParams();

  // Mock traceability data (for demo)
  const traceabilityData = {
    fiberOrigin: "Ethiopia 🌍",
    spinningFacility: "Addis Ababa Textile Co.",
    carbonScore: "A+ (Low Impact)"
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Detail</h1>
      <p>Product ID: {id}</p>

      <SourcingJourney data={traceabilityData} />
    </div>
  );
}