export default function MetricCard({ label, value, accent }) {
  return (
    <article className={`metric-card metric-${accent}`}>
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  );
}

