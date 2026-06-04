import "./AISummary.css";

function AISummary( {summary, issues} ){
    return(
        <div className="ai-summary">
            <div className="ai-summary-label">✦ AI Generated Summary</div>
            <p>{summary}</p>
            <div className="ai-tags">
                {issues.map((issue) => (
                    <span key={issue}className="ai-tag">{issue}</span>
                ))}
            </div>
        </div>
    );
}

export default AISummary;