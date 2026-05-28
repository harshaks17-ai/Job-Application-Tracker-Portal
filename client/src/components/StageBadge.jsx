const StageBadge = ({ status }) => {
  return <span className={`stage-badge ${status?.toLowerCase()}`}>{status}</span>;
};

export default StageBadge;

