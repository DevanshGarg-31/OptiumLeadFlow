import StatCard from '../components/StatCard';
import { useState } from 'react';

export default function DashBoard() {  
  
const [leads, setLeads] = useState([
  { id: 1, name: "Rahul", status: "New" },
  { id: 2, name: "Amit", status: "Pending" },
  { id: 3, name: "Priya", status: "Converted" },
  { id: 4, name: "Neha", status: "New" },
  { id: 5, name: "Karan", status: "Pending" },
]);

const totalLeads = leads.length;

const newLeads= leads.filter((lead)=>lead.status==="New").length;

const pendingLeads = leads.filter((lead)=>lead.status==="Pending").length;

const convertedLeads = leads.filter((lead)=>lead.status==="Converted").length;
const stats = [
  { id: 1, title: "Total Leads", value: totalLeads },
  { id: 2, title: "New Leads", value: newLeads },
  { id: 3, title: "Pending Leads", value: pendingLeads },
  { id: 4, title: "Converted Leads", value: convertedLeads }
];

    return (
        <div>
            <h1>DashBoard</h1>
            <div className="stats-container">

        {stats.map((stat)=>(
            <StatCard key={stat.id} title={stat.title} value={stat.value}></StatCard>        ))}
            </div>
           <button onClick={()=>(setLeads( (prevLeads)=>[...prevLeads, { id: prevLeads.length + 1, name: "Devansh", status: "New" }]))}>Add Lead</button>
        </div>
    )
}