// import { useState } from "react";

// function BookingForm({ hall }) {
//   const [form, setForm] = useState({
//     date: "",
//     from: "",
//     to: "",
//     podium: false,
//     mics: 0,
//     projector: false,
//     occasion: "",
//     studentIncharge: "",
//     facultyIncharge: "",
//     remarks: "",
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleSubmit = (e) => {
//   e.preventDefault();

//   const bookingData = { ...form, hall };

//   fetch("http://localhost:5000/api/book", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(bookingData),
//   })
//     .then((res) => res.json())
//     .then((data) => {
//       alert(data.message || "Booking confirmed!");
//     })
//     .catch((err) => {
//       console.error("Booking failed:", err);
//       alert("Booking failed. Try again later.");
//     });
// };


//   return (
//     <div className="booking-form">
//       <h2>Booking: {hall}</h2>
//       <form onSubmit={handleSubmit} className="form-container">
        
//         <div className="section">
//           <h3>Booking Details</h3>
//           <label>Date:
//             <input type="date" name="date" onChange={handleChange} required />
//           </label>
//           <label>From:
//             <input type="time" name="from" onChange={handleChange} required />
//           </label>
//           <label>To:
//             <input type="time" name="to" onChange={handleChange} required />
//           </label>
//         </div>

//         <div className="section">
//           <h3>Required Facilities</h3>
//           <label>
//             <input type="checkbox" name="podium" onChange={handleChange} />
//             Podium
//           </label>
//           <label>
//             Mics:
//             <input type="number" name="mics" min="0" onChange={handleChange} />
//           </label>
//           <label>
//             <input type="checkbox" name="projector" onChange={handleChange} />
//             Projector
//           </label>
//         </div>

//         <div className="section">
//           <h3>Additional Details</h3>
//           <label>Occasion:
//             <input
//               type="text"
//               name="occasion"
//               onChange={handleChange}
//               required
//               placeholder="e.g. Guest Lecture"
//             />
//           </label>
//           <label>Student In-Charge:
//             <input
//               type="text"
//               name="studentIncharge"
//               onChange={handleChange}
//               required
//               placeholder="Full Name"
//             />
//           </label>
//           <label>Faculty In-Charge:
//             <input
//               type="text"
//               name="facultyIncharge"
//               onChange={handleChange}
//               required
//               placeholder="Full Name"
//             />
//           </label>
//           <label>Remarks:
//             <textarea
//               name="remarks"
//               rows="3"
//               placeholder="Any special instructions..."
//               onChange={handleChange}
//             ></textarea>
//           </label>
//         </div>

//         <button type="submit">Confirm Booking</button>
//       </form>
//     </div>
//   );
// }

// export default BookingForm;
import { useState } from "react";

function BookingForm({ hall }) {
  const [form, setForm] = useState({
    date: "",
    from: "",
    to: "",
    podium: false,
    mics: 0,
    projector: false,
    occasion: "",
    studentIncharge: "",
    facultyIncharge: "",
    remarks: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingData = { ...form, hall };

    fetch("http://localhost:5000/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookingData),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message || "Booking confirmed!");
        window.location.reload(); // ✅ Refreshes the page
      })
      .catch((err) => {
        console.error("Booking failed:", err);
        alert("Booking failed. Try again later.");
      });
  };

  return (
    <div className="booking-form">
      <h2>Booking: {hall}</h2>
      <form onSubmit={handleSubmit} className="form-container">
        <div className="section">
          <h3>Booking Details</h3>
          <label>Date:
            <input type="date" name="date" onChange={handleChange} required />
          </label>
          <label>From:
            <input type="time" name="from" onChange={handleChange} required />
          </label>
          <label>To:
            <input type="time" name="to" onChange={handleChange} required />
          </label>
        </div>

        <div className="section">
          <h3>Required Facilities</h3>
          <label>
            <input type="checkbox" name="podium" onChange={handleChange} />
            Podium
          </label>
          <label>
            Mics:
            <input type="number" name="mics" min="0" onChange={handleChange} />
          </label>
          <label>
            <input type="checkbox" name="projector" onChange={handleChange} />
            Projector
          </label>
        </div>

        <div className="section">
          <h3>Additional Details</h3>
          <label>Occasion:
            <input
              type="text"
              name="occasion"
              onChange={handleChange}
              required
              placeholder="e.g. Guest Lecture"
            />
          </label>
          <label>Student In-Charge:
            <input
              type="text"
              name="studentIncharge"
              onChange={handleChange}
              required
              placeholder="Full Name"
            />
          </label>
          <label>Faculty In-Charge:
            <input
              type="text"
              name="facultyIncharge"
              onChange={handleChange}
              required
              placeholder="Full Name"
            />
          </label>
          <label>Remarks:
            <textarea
              name="remarks"
              rows="3"
              placeholder="Any special instructions..."
              onChange={handleChange}
            ></textarea>
          </label>
        </div>

        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
}

export default BookingForm;
