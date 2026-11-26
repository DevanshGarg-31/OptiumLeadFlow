import leads from "../data/leads.js";
import LeadRow from "../components/LeadRow.jsx";
export default function Leads() {
  return (
    <div>
      <h1>Leads</h1>

      <div className="leads-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Source</th>
              <th>Company</th>
              <th>Value</th>
              <th>Last Contacted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.length ? (
              leads.map((lead) => <LeadRow key={lead.id} lead={lead} />)
            ) : (
              <tr>
                <td colSpan={9}>No leads found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
