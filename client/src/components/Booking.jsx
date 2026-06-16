import React, { useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import qrImage from '../assets/sampleqr.png';
import Bill from './Bill';
import html2canvas from "html2canvas";
import jsPDF from 'jspdf';

const Booking = () => {

  const doctorsList = [
    {
      name: "Dr. Amit Sharma",
      speciality: "Cardiologist",
      fee: 800,
      availability: "Mon, Wed, Fri",
      timeSlot: "10:00 AM - 1:00 PM",
      note: ""
    },
    {
      name: "Dr. Priya Sen",
      speciality: "Dermatologist",
      fee: 700,
      availability: "Tue, Thu, Sat",
      timeSlot: "11:00 AM - 3:00 PM",
      note: ""
    },
    {
      name: "Dr. Rahul Das",
      speciality: "Orthopedic",
      fee: 900,
      availability: "Mon, Tue, Thu",
      timeSlot: "5:00 PM - 8:00 PM",
      note: ""
    },
    {
      name: "Dr. Neha Gupta",
      speciality: "Pediatrician",
      fee: 600,
      availability: "Mon - Sat",
      timeSlot: "9:00 AM - 12:00 PM",
      note: ""
    },
    {
      name: "Dr. Arjun Roy",
      speciality: "Neurologist",
      fee: 1200,
      availability: "Wed, Fri, Sat",
      timeSlot: "4:00 PM - 7:00 PM",
      note: ""
    },
    {
      name: "Dr. Sneha Kapoor",
      speciality: "Gynecologist",
      fee: 850,
      availability: "Tue, Thu, Sun",
      timeSlot: "10:00 AM - 2:00 PM",
      note: ""
    },
    {
      name: "Dr. Vikram Singh",
      speciality: "ENT Specialist",
      fee: 650,
      availability: "Mon, Wed, Fri",
      timeSlot: "6:00 PM - 9:00 PM",
      note: ""
    },
    {
      name: "Dr. Ananya Bose",
      speciality: "General Physician",
      fee: 500,
      availability: "Daily",
      timeSlot: "8:00 AM - 11:00 AM",
      note: ""
    },
  ];

  const location = useLocation();

  const [doctorInput, setDoctorInput] = useState(
    location.state?.doctorName || ""
  );

  const [appointmentTime, setAppointmentTime] = useState(
    location.state?.timeSlot || ""
  );
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [name, setName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [whatsappAvailable, setWhatsappAvailable] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  React.useEffect(() => {

    if (location.state?.doctorName) {

      setSelectedDoctor({
        name: location.state.doctorName,
        fee: location.state.consultationFee,
      });

    }

  }, [location.state]);



  const billRef = useRef();

  const addDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setAppointmentTime(doctor.timeSlot); // ✅ auto-fill
    setDoctorInput("");
    setShowDropdown(false);
  };

  const removeDoctor = () => {
    setSelectedDoctor(null);
    setAppointmentTime(""); // ✅ clear on remove
  };

  const totalAmount = selectedDoctor ? selectedDoctor.fee : 0;

  const clearForm = () => {
    setName("");
    setMobileNumber("");
    setEmail("");
    setWhatsappAvailable(false);

    setDoctorInput("");
    setSelectedDoctor(null);
    setAppointmentDate("");
    setAppointmentTime("");

    setPaymentMethod("");
    setShowDropdown(false);
    setCardNumber("");
    setCvv("");
    setExpiryDate("");
  };

  const downloadBill = async () => {

    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!mobileNumber.trim()) {
      alert("Please enter your mobile number");
      return;
    }

    if (!selectedDoctor) {
      alert("Please select a doctor");
      return;
    }

    if (!appointmentDate) {
      alert("Please select an appointment date");
      return;
    }
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    // ✅ Save to MongoDB
    try {
      const response = await fetch('http://localhost:1234/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          mobileNumber,
          whatsappAvailable,
          email,
          doctorName: selectedDoctor.name,
          consultationFee: selectedDoctor.fee,
          appointmentDate,
          appointmentTime,
          paymentMethod,
        }),
      });

      if (!response.ok) {
        alert('Failed to book appointment. Please try again.');
        return;
      }

    } catch (error) {
      alert('Server error. Please try again.');
      return;
    }

    // ✅ Then generate PDF as before

    await new Promise((resolve) => setTimeout(resolve, 300));

    const canvas = await html2canvas(billRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      scrollX: 0,
      scrollY: 0,
      windowWidth: 1000,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("Appointment-Receipt.pdf");

    clearForm();
  };

  return (
    <div className="flex justify-center items-center min-h-[90vh] bg-gray-200 py-10">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-[650px]">

        <h1 className="text-4xl font-bold text-blue-950 text-center mb-8">
          Book An Appointment
        </h1>

        <form className="flex flex-col gap-6">

          <div>
            <label className="block text-lg font-semibold mb-2">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold mb-2">Mobile Number</label>
            <input
              type="text"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="Enter mobile number"
              className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950"
            />

            <label className="flex items-center gap-3 mt-3">
              <input
                type="checkbox"
                checked={whatsappAvailable}
                onChange={(e) => setWhatsappAvailable(e.target.checked)}
                className="cursor-pointer"
              />
              Is the number available in WhatsApp?*
            </label>
          </div>

          <div>
            <label className="block text-lg font-semibold mb-2">Email (Optional)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950"
            />
          </div>

          <div className="relative">
            <label className="block text-lg font-semibold mb-2">
              Select Your Doctor
            </label>

            <input
              type="text"
              value={doctorInput}
              onChange={(e) => setDoctorInput(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
              placeholder="Search doctors..."
              className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950"
            />

            {showDropdown && (
              <div className="absolute w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg z-10 max-h-52 overflow-y-auto">
                {doctorsList
                  .filter((doctor) =>
                    doctor.name.toLowerCase().includes(doctorInput.toLowerCase())
                  )
                  .map((doctor, index) => (
                    <div
                      key={index}
                      onClick={() => addDoctor(doctor)}
                      className="px-4 py-3 hover:bg-blue-100 cursor-pointer transition flex justify-between"
                    >
                      <span>{doctor.name}</span>
                      <span className="text-blue-950 font-semibold">
                        ₹ {doctor.fee}
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {selectedDoctor && (
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold text-blue-950">
                Selected Doctor
              </h2>

              <div className="border border-gray-300 rounded-xl p-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-semibold">
                      {selectedDoctor.name}
                    </h3>
                    <p className="text-blue-950 font-bold mt-2">
                      Consultation Fee: ₹ {selectedDoctor.fee}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={removeDoctor}
                    className="text-red-500 text-xl font-bold hover:text-red-700"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Appointment Date & Time */}

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="block text-lg font-semibold mb-2">
                Select Date
              </label>

              <input
                type="date"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950 cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-lg font-semibold mb-2">
                Select Time
              </label>

              <input
                type="text"
                value={appointmentTime}
                readOnly
                className="w-full border border-gray-400 rounded-md px-4 py-3 bg-gray-100 font-medium"
              />
            </div>

          </div>

          <div>
            <label className="block text-lg font-semibold mb-2">
              Consultation Fee
            </label>

            <input
              type="text"
              value={`₹ ${totalAmount}`}
              readOnly
              className="w-full border border-gray-400 rounded-md px-4 py-3 bg-gray-100 font-bold text-blue-950"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold mb-3">
              Payment Method
            </label>

            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  value="Cash on Counter"
                  checked={paymentMethod === "Cash on Counter"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="cursor-pointer"
                />
                Cash on Counter
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  value="Card"
                  checked={paymentMethod === "Card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="cursor-pointer"
                />
                Card
              </label>

              {/* Card Details */}
              {
                paymentMethod === "Card" && (

                  <div className="border border-gray-300 rounded-xl p-5 bg-gray-50 flex flex-col gap-5">

                    <h2 className="text-2xl font-bold text-blue-950">
                      Card Details
                    </h2>

                    {/* Card Number */}
                    <div>

                      <label className="block font-semibold mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="Enter card number"
                        maxLength="16"
                      />

                    </div>

                    {/* CVV + Expiry */}
                    <div className="grid grid-cols-2 gap-5">

                      {/* CVV */}
                      <div>

                        <label className="block font-semibold mb-2">
                          CVV
                        </label>

                        <input
                          type="password"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value)}
                          placeholder="CVV"
                          maxLength="3"
                        />

                      </div>

                      {/* Expiry Date */}
                      <div>

                        <label className="block font-semibold mb-2">
                          Expiry Date
                        </label>

                        <input
                          type="month"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                        />

                      </div>

                    </div>

                  </div>

                )
              }

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  value="Online"
                  checked={paymentMethod === "Online"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="cursor-pointer"
                />
                Online
              </label>

              {paymentMethod === "Online" && (
                <div className="border border-gray-300 rounded-xl p-5 bg-gray-50 flex flex-col items-center gap-5">
                  <h2 className="text-2xl font-bold text-blue-950">
                    Scan & Pay
                  </h2>

                  <img
                    src={qrImage}
                    alt="QR Code"
                    className="w-64 h-64 object-contain border border-gray-300 rounded-xl shadow-md"
                  />
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={downloadBill}
            className="bg-blue-950 text-white py-3 rounded-md text-lg hover:bg-blue-800 transition mt-4 cursor-pointer"
          >
            Book Appointment
          </button>

        </form>

        <div
          ref={billRef}
          style={{
            position: "absolute",   // ← change this to "fixed"
            left: "-9999px",
            top: 0,
            width: "1000px",
            background: "white",
            padding: "20px",
          }}
        >
          <Bill
            customerName={name}
            mobileNumber={mobileNumber}
            whatsappAvailable={whatsappAvailable}
            email={email}
            doctor={selectedDoctor}
            paymentMethod={paymentMethod}
            totalAmount={totalAmount}
            appointmentDate={appointmentDate}   // ✅ add this
            appointmentTime={appointmentTime}
          />
        </div>

      </div>
    </div>
  );
};

export default Booking;
