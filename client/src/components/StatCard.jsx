const StatCard = ({ label, value, hint }) => {
  return (
    <section className="stat-card">
      <p>{label}</p>
      <strong>{value}</strong>
      {hint && <span>{hint}</span>}
    </section>
  );
};

export default StatCard;

