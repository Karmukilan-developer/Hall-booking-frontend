const halls = ["Kalam Hall", "DC Hall", "IIT Remote Center"];

function HallSelection({ onSelect }) {
  return (
    <div className="hall-selection">
      <h2>Select a Hall</h2>
      {halls.map((hall) => (
        <button key={hall} onClick={() => onSelect(hall)}>
          {hall}
        </button>
      ))}
    </div>
  );
}

export default HallSelection;
