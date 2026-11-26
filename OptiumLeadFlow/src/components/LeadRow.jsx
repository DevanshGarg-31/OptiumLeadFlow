
import StatusBadge from "./StatusBadge.jsx";
export default function LeadRow({ lead })
{
     const { name, email, phone, status, source, company,value,lastContacted } = lead;
  return (
    <tr>
        <td>{name}</td>
        <td>{email}</td>
        <td>{phone}</td>
        <td><StatusBadge status={status} /></td>
        <td>{source}</td>
        <td>{company}</td>
        <td>₹{value?.toLocaleString("en-IN")}</td>
        <td>{lastContacted || "Not contacted yet"}</td>
        <td>
          <button>View</button>
        </td>

    </tr>
  )
} 