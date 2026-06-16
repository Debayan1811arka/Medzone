import React, { useState, useRef } from 'react';
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import qrImage from '../assets/sampleqr.png';
import Bill from './Bill';
import html2canvas from "html2canvas";
import jsPDF from 'jspdf';

const Buying = () => {

  const location = useLocation();

  const medicinesList = [
    { name: "Paracetamol", price: 50 },
    { name: "Azithromycin", price: 120 },
    { name: "Vitamin C", price: 30 },
    { name: "Cough Syrup", price: 90 },
    { name: "Dolo 650", price: 60 },
    { name: "Amoxicillin", price: 150 },
    { name: "Ibuprofen", price: 80 },
    { name: "Cetirizine", price: 40 },
  ];

  const [medicineInput, setMedicineInput] = useState(
    location.state?.medicineName || ""
  );

  const [selectedMedicines, setSelectedMedicines] = useState(
    location.state?.medicineName
      ? [
        {
          name: location.state.medicineName,
          price: location.state.medicinePrice,
          quantity: 1,
        },
      ]
      : []
  );
  const [showDropdown, setShowDropdown] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState("");

  const [name, setName] = useState("");

  const [mobileNumber, setMobileNumber] = useState("");

  const [email, setEmail] = useState("");

  const [whatsappAvailable, setWhatsappAvailable] = useState(false);

  const billRef = useRef();
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  // Add Medicine
  const addMedicine = (medicine) => {

    const alreadyExists = selectedMedicines.find(
      (item) => item.name === medicine.name
    );

    if (!alreadyExists) {

      setSelectedMedicines([
        ...selectedMedicines,
        {
          ...medicine,
          quantity: 1,
        },
      ]);
    }

    setMedicineInput("");

    setShowDropdown(false);
  };

  // Remove Medicine
  const removeMedicine = (medicineName) => {

    setSelectedMedicines(
      selectedMedicines.filter(
        (item) => item.name !== medicineName
      )
    );
  };


  const clearForm = () => {
    setName("");
    setMobileNumber("");
    setEmail("");
    setWhatsappAvailable(false);
    setMedicineInput("");
    setSelectedMedicines([]);
    setPaymentMethod("");
    setShowDropdown(false);
    setCardNumber("");
    setCvv("");
    setExpiryDate("");
  };


  // Update Quantity
  const updateQuantity = (medicineName, quantity) => {

    setSelectedMedicines(

      selectedMedicines.map((item) =>

        item.name === medicineName
          ? {
            ...item,
            quantity: Number(quantity),
          }
          : item
      )
    );
  };

  // Total Amount
  const totalAmount = selectedMedicines.reduce(

    (total, medicine) =>

      total + medicine.price * medicine.quantity,

    0
  );

  const downloadBill = async () => {

    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!mobileNumber.trim()) {
      alert("Please enter your mobile number");
      return;
    }

    if (selectedMedicines.length === 0) {
      alert("Please select at least one medicine");
      return;
    }

    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    // ✅ Save to MongoDB
    try {
      const response = await fetch('http://localhost:1234/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          mobileNumber,
          whatsappAvailable,
          email,
          medicines: selectedMedicines,
          totalAmount,
          paymentMethod,
        }),
      });

      if (!response.ok) {
        alert('Failed to place order. Please try again.');
        return;
      }

    } catch (error) {
      alert('Server error. Please try again.');
      return;
    }

    // ✅ Then generate PDF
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
    pdf.save("MedZone-Invoice.pdf");

    clearForm();
  };

  return (

    <div className="flex justify-center items-center min-h-[90vh] bg-gray-200 py-10">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-[650px]">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-blue-950 text-center mb-8">
          Buy Medicines
        </h1>

        <form className="flex flex-col gap-6">

          {/* Name */}
          <div>

            <label className="block text-lg font-semibold mb-2">
              Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950"
            />

          </div>

          {/* Mobile */}
          <div>

            <label className="block text-lg font-semibold mb-2">
              Mobile Number
            </label>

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
                className="cursor-pointer"
                onChange={(e) =>
                  setWhatsappAvailable(e.target.checked)
                }
              />

              Is the number available in WhatsApp?*

            </label>

          </div>

          {/* Email */}
          <div>

            <label className="block text-lg font-semibold mb-2">
              Email (Optional)
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950"
            />

          </div>

          {/* Select Medicines */}
          <div className="relative">

            <label className="block text-lg font-semibold mb-2">
              Select Medicines
            </label>

            <input
              type="text"
              value={medicineInput}
              onChange={(e) => setMedicineInput(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => {

                setTimeout(() => {
                  setShowDropdown(false);
                }, 200);

              }}
              placeholder="Search medicines..."
              className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950"
            />

            {/* Dropdown */}
            {
              showDropdown && (

                <div className="absolute w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg z-10 max-h-52 overflow-y-auto">

                  {
                    medicinesList
                      .filter((medicine) =>
                        medicine.name
                          .toLowerCase()
                          .includes(
                            medicineInput.toLowerCase()
                          )
                      )
                      .map((medicine, index) => (

                        <div
                          key={index}
                          onClick={() => addMedicine(medicine)}
                          className="px-4 py-3 hover:bg-blue-100 cursor-pointer transition flex justify-between"
                        >

                          <span>{medicine.name}</span>

                          <span className="text-blue-950 font-semibold">
                            ₹ {medicine.price}
                          </span>

                        </div>

                      ))
                  }

                </div>

              )
            }

          </div>

          {/* Selected Medicines */}
          {
            selectedMedicines.length > 0 && (

              <div className="flex flex-col gap-4">

                <h2 className="text-2xl font-bold text-blue-950">
                  Selected Medicines
                </h2>

                {
                  selectedMedicines.map((medicine, index) => (

                    <div
                      key={index}
                      className="border border-gray-300 rounded-xl p-4 flex flex-col gap-4 shadow-sm"
                    >

                      {/* Medicine Name */}
                      <div className="flex justify-between items-center">

                        <h3 className="text-xl font-semibold">
                          {medicine.name}
                        </h3>

                        <button
                          type="button"
                          onClick={() => removeMedicine(medicine.name)}
                          className="text-red-500 text-xl font-bold hover:text-red-700"
                        >
                          ✕
                        </button>

                      </div>

                      {/* Quantity + Price */}
                      <div className="grid grid-cols-3 gap-4 items-center">

                        {/* Quantity */}
                        <div>

                          <label className="block mb-1 font-medium">
                            Quantity
                          </label>

                          <input
                            type="number"
                            min="1"
                            value={medicine.quantity}
                            onChange={(e) =>
                              updateQuantity(
                                medicine.name,
                                e.target.value
                              )
                            }
                            className="w-full border border-gray-400 rounded-md px-3 py-2"
                          />

                        </div>

                        {/* Price */}
                        <div>

                          <label className="block mb-1 font-medium">
                            Price
                          </label>

                          <div className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100">
                            ₹ {medicine.price}
                          </div>

                        </div>

                        {/* Subtotal */}
                        <div>

                          <label className="block mb-1 font-medium">
                            Subtotal
                          </label>

                          <div className="border border-gray-300 rounded-md px-3 py-2 bg-gray-100 font-semibold text-blue-950">
                            ₹ {medicine.price * medicine.quantity}
                          </div>

                        </div>

                      </div>

                    </div>

                  ))
                }

              </div>

            )
          }

          {/* Final Amount */}
          <div>

            <label className="block text-lg font-semibold mb-2">
              Total Amount
            </label>

            <input
              type="text"
              value={`₹ ${totalAmount}`}
              readOnly
              className="w-full border border-gray-400 rounded-md px-4 py-3 bg-gray-100 font-bold text-blue-950"
            />

          </div>

          {/* Payment Method */}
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
                  className="cursor-pointer"
                  checked={paymentMethod === "Cash on Counter"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                Cash on Counter

              </label>

              <label className="flex items-center gap-3">

                <input
                  type="radio"
                  name="payment"
                  value="Card"
                  className="cursor-pointer"
                  checked={paymentMethod === "Card"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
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
                        placeholder="Enter card number"
                        maxLength="16"
                        className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950"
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
                          placeholder="CVV"
                          maxLength="3"
                          className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950"
                        />

                      </div>

                      {/* Expiry Date */}
                      <div>

                        <label className="block font-semibold mb-2">
                          Expiry Date
                        </label>

                        <input
                          type="month"
                          className="w-full border border-gray-400 rounded-md px-4 py-3 outline-none focus:border-blue-950"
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
                  className="cursor-pointer"
                  checked={paymentMethod === "Online"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                Online

              </label>
              {/* Online Payment QR */}
              {
                paymentMethod === "Online" && (

                  <div className="border border-gray-300 rounded-xl p-5 bg-gray-50 flex flex-col items-center gap-5">

                    <h2 className="text-2xl font-bold text-blue-950">
                      Scan & Pay
                    </h2>

                    <img
                      src={qrImage}
                      alt="QR Code"
                      className="w-64 h-64 object-contain border border-gray-300 rounded-xl shadow-md"
                    />

                    <p className="text-gray-600 text-center">
                      Scan the QR code using any UPI app to complete the payment.
                    </p>

                  </div>

                )
              }

            </div>

          </div>



          {/* Button */}
          <button
            type="button"
            onClick={downloadBill}
            className="bg-blue-950 text-white py-3 rounded-md text-lg hover:bg-blue-800 transition mt-4"
          >
            Confirm Purchase
          </button>

        </form>

        <div
          ref={billRef}
          style={{
            position: "fixed",      // ✅ changed from "absolute"
            left: "-9999px",
            top: "0px",
            width: "1000px",
            background: "white",
            padding: "20px",
            zIndex: -1
          }}
        >
          <Bill
            customerName={name}
            mobileNumber={mobileNumber}
            whatsappAvailable={whatsappAvailable}
            email={email}
            medicines={selectedMedicines}
            paymentMethod={paymentMethod}
            totalAmount={totalAmount}
          />
        </div>

      </div>

    </div>

  );
};

export default Buying;