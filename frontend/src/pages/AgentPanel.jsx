
function AgentPanel() {
  return (
    <div className="page-container">
      <h1>Agent Panel</h1>

      <p>Welcome to the SwiftParcel Agent Dashboard.</p>

      <section className="agent-section">
        <h2>Parcel Status Management</h2>
        <p>
          Agents will be able to view assigned parcels
          and update their delivery status here.
        </p>

        <div className="agent-placeholder">
          Status updates will appear here.
        </div>
      </section>
    </div>
  );
}

export default AgentPanel;
