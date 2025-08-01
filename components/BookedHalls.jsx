// // src/components/BookedHalls.jsx
// import { useEffect, useState } from "react";

// function BookedHalls() {
//   const [bookings, setBookings] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:5000/api/bookings")
//       .then((res) => res.json())
//       .then((data) => setBookings(data))
//       .catch((err) => {
//         console.error("Error fetching bookings:", err);
//       });
//   }, []);

//   return (
//     <div className="booked-halls">
//       <h2>📋 Booked Halls</h2>
//       {bookings.length === 0 ? (
//         <p>No bookings yet.</p>
//       ) : (
//         <ul>
//           {bookings.map((booking) => (
//             <li key={booking._id} className="booking-card">
//               <h3>{booking.hall}</h3>
//               <p><strong>Date:</strong> {booking.date}</p>
//               <p><strong>Time:</strong> {booking.from} - {booking.to}</p>
//               <p><strong>Occasion:</strong> {booking.occasion}</p>
//               <p><strong>In-Charges:</strong> {booking.studentIncharge} / {booking.facultyIncharge}</p>
//               <p><strong>Facilities:</strong>
//                 {booking.podium && " Podium,"}
//                 {booking.projector && " Projector,"}
//                 {booking.mics > 0 && ` ${booking.mics} Mic(s)`}
//               </p>
//               {booking.remarks && <p><strong>Remarks:</strong> {booking.remarks}</p>}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default BookedHalls;
import { useEffect, useState } from "react";

function BookedHalls() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/bookings")
      .then((res) => res.json())
      .then((data) => setBookings(data))
      .catch((err) => {
        console.error("Error fetching bookings:", err);
      });
  }, []);

  const grouped = bookings.reduce((acc, booking) => {
    acc[booking.hall] = acc[booking.hall] || [];
    acc[booking.hall].push(booking);
    return acc;
  }, {});

  return (
    <div className="booked-halls">
      <h2>Booked Halls</h2>
      {Object.entries(grouped).map(([hallName, hallBookings]) => (
        <div key={hallName} className="hall-group">
          <h3>{hallName}</h3>
          <ul>
            {hallBookings.map((b, index) => (
              <li key={index}>
                <strong>{b.date}</strong> | {b.from} - {b.to} | {b.occasion}<br />
                <small>By: {b.studentIncharge} / {b.facultyIncharge}</small>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default BookedHalls;
