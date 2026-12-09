
function MatchCard(props) {
  return (
    <div className="match-card">
      <h3>{props.teams}</h3>
      <p>Date: {props.date}</p>
      <p>Venue: {props.venue}</p>

      <button onClick={props.onBook}>
        Book Ticket
      </button>
    </div>
  );
}

export default MatchCard;
