import leads from "../data/leads.js"
export default function Leads() {  
    return (
        <div>
            <h1>Leads</h1>
            
        <div className="leads-container">
            {leads.map((lead) => (
                <div key={lead.id} className="lead-card">
                    <h2>{lead.name}</h2>
                    <p>Email: {lead.email}</p>
                    <p>Phone: {lead.phone}</p>
                    <p>Status: {lead.status}</p>
                    <p>Source: {lead.source}</p>
                </div>
            ))}
        </div>
        </div>
    )
}