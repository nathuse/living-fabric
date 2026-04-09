export default function SourcingJourney({ data }) {
  return (
    <div style={{
      marginTop: "30px",
      padding: "20px",
      border: "1px solid #ccd5ae",
      borderRadius: "12px",
      background: "#eef2e6"
    }}>
      <h2>🌱 Sourcing Journey</h2>

      <ul>
        <li><strong>Fiber Origin:</strong> {data.fiberOrigin}</li>
        <li><strong>Spinning Facility:</strong> {data.spinningFacility}</li>
        <li><strong>Carbon Footprint:</strong> {data.carbonScore}</li>
      </ul>
    </div>
  );
}