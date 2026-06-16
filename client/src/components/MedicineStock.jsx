import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const MedicineStock = () => {
  const navigate = useNavigate();
  const [medicinesList, setMedicinesList] = useState([]);

  useEffect(() => {
  fetchMedicines();
}, []);

const fetchMedicines = async () => {

  try {

    const response = await fetch(
      "http://localhost:1234/api/medicines"
    );

    const data = await response.json();

    setMedicinesList(data);

  } catch (error) {

    console.error(error);

  }

};


const handleBuyNow = (medicine) => {
  navigate("/buying", {
    state: {
      medicineName: medicine.name,
      medicinePrice: medicine.price,
    },
  });
};

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-blue-950 text-center mb-3">
          Medicine Stock
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Check medicine availability and prices.
        </p>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="bg-blue-950 text-white">

                  <th className="px-6 py-4 text-left border-r border-blue-800">
                    Medicine
                  </th>

                  <th className="px-6 py-4 text-center border-r border-blue-800">
                    Price
                  </th>

                  <th className="px-6 py-4 text-center border-r border-blue-800">
                    Stock Availability
                  </th>

                  <th className="px-6 py-4 text-center">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>

                {medicinesList.map((medicine, index) => (

                  <tr
                    key={index}
                    className="border-b hover:bg-blue-50 transition"
                  >

                    <td className="px-6 py-4 border-r border-gray-300">
                      {medicine.name}
                    </td>

                    <td className="px-6 py-4 text-center font-semibold text-blue-950 border-r border-gray-300">
                      ₹ {medicine.price}
                    </td>

                    <td className="px-6 py-4 text-center border-r border-gray-300">
                      {medicine.stock} Units
                    </td>

                    <td className="px-6 py-4 text-center">

                      <button
                        onClick={() => handleBuyNow(medicine)}
                        disabled={medicine.stock === "Out of Stock"}
                        className={`px-5 py-2 rounded-lg text-white transition ${medicine.stock === "Out of Stock"
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-blue-950 hover:bg-blue-800"
                          }`}
                      >
                        Buy Now
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        <div className="mt-6 text-sm text-gray-600">
          <strong>Note:</strong> Medicines marked as "Out of Stock" cannot be
          purchased until restocked.
        </div>

      </div>
    </div>
  );
};

export default MedicineStock;