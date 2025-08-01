// import BookedHalls from "./BookedHalls"; 

// function Home({ onBook }) {
//   return (
//     <div className="home">
//         <h1>KANGEYAM INSTITUTE OF TECHNOLOGY</h1>
//       <h1>Welcome to Hall Booking</h1>
//       <button onClick={onBook}>Book Hall</button>

//       {/* Show booked halls below */}
//       <BookedHalls />
//     </div>
//   );
// }


// export default Home;




import { useState } from "react";
import BookedHalls from "./BookedHalls"; // Adjust path as needed

function Home({ onBook }) {
  const [showBookings, setShowBookings] = useState(false);

  return (
    <div className="home">
      <h1>Welcome to Hall Booking</h1>

      <button onClick={onBook}>Book Hall</button>
      <button onClick={() => setShowBookings(!showBookings)}>
        {showBookings ? "Hide Booked Halls" : "Show Booked Halls"}
      </button>

      {showBookings && <BookedHalls />}
    </div>
  );
}

export default Home;

