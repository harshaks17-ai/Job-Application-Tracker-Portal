const KeywordPanel = ({ keywords = [] }) => {
  if (!keywords.length) {
    return <p className="muted">Paste a job description to extract tailoring keywords.</p>;
  }

  return (
    <div className="keyword-list">
      {keywords.map((keyword) => (
        <span key={keyword}>{keyword}</span>
      ))}
    </div>
  );
};

export default KeywordPanel;

