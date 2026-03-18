import Navbar from "../components/Navbar";

function Dashboard() {
  const now = new Date();
  const lastUpdated = now.toLocaleString();

  const stats = [
    { label: "Active junctions", value: "8", hint: "Online controllers reporting" },
    { label: "Congestion level", value: "Moderate", hint: "Avg. across key roads" },
    { label: "Incidents", value: "2", hint: "Reported in last 60 min" },
    { label: "Avg. speed", value: "28 km/h", hint: "City-wide estimate" },
  ];

  return (
    <>
      <Navbar />
      <div className="page">
        <div className="pageHeader">
          <div>
            <h1 className="pageTitle">📊 Dashboard</h1>
            <p className="pageSubtitle">Overview of the traffic system</p>
          </div>
          <div className="badge" title="Last updated timestamp (local)">
            Last updated: <strong>{lastUpdated}</strong>
          </div>
        </div>

        <div className="grid">
          {stats.map((s) => (
            <div key={s.label} className="card statCard">
              <div className="statLabel">{s.label}</div>
              <div className="statValue">{s.value}</div>
              <div className="statHint">{s.hint}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <h2 className="cardTitle">Quick actions</h2>
          <div className="actionsRow">
            <a className="actionLink" href="/traffic">
              View live traffic →
            </a>
            <a className="actionLink" href="/analytics">
              Open analytics →
            </a>
            <a className="actionLink" href="/emergency">
              Emergency panel →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;