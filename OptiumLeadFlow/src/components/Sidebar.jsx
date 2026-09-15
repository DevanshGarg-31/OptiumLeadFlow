import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Sidebar</h2>
      <ul>
        <li><Link to="/">DashBoard</Link></li>
        <li><Link to="/leads">Leads</Link></li>
        <li><Link to="/pipeline">Pipeline</Link></li>
        <li><Link to="/analytics">Analytics</Link></li>
      </ul>
    </div>
  )
}