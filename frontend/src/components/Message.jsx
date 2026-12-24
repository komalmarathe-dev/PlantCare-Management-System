function Message({ message }) {
  if (!message) return null;

  return (
    <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 1050 }}>
      <div className="alert alert-success shadow-sm mb-0">
        {message}
      </div>
    </div>
  );
}

export default Message;