function HealthPage({ health }) {
  return (
    <div className="health-card">
      <h2>API Health</h2>
      {health ? (
        <div className="health-details">
          <div>Status: <strong>{health.status}</strong></div>
          {health.database && <div>Database: <strong>{health.database}</strong></div>}
          {health.uptime && <div>Uptime: <strong>{health.uptime}s</strong></div>}
        </div>
      ) : (
        <div className="empty-state">Health status is unavailable.</div>
      )}
    </div>
  );
}

export default HealthPage;
