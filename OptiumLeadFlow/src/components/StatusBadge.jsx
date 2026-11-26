export default function StatusBadge({ status }) {
    let statusClass="";
    switch (status) {
        case "New":
            statusClass = "status-new";
            break;
        case "Contacted":
            statusClass = "status-contacted";
            break;
        case "Qualified":
            statusClass = "status-qualified";
            break;
        case "Won":
            statusClass = "status-won";
            break;    
        case "Lost":
            statusClass = "status-lost";
            break;
        default:
            statusClass = "status-default"; 
    }
  return (
    <>
        <span className={`status-badge ${statusClass}`}>{status}</span>
    </>
  );
}

