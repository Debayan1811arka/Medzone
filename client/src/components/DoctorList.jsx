import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const DoctorsList = () => {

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

  const navigate = useNavigate();


  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-blue-950 text-center mb-3">
          Our Doctors
        </h1>

        <p className="text-center text-gray-600 mb-10">
          View doctor availability, consultation fees, and visiting days.
        </p>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="bg-blue-950 text-white">

                  <th className="px-6 py-4 text-left border-r border-blue-800">
                    Doctor Name
                  </th>

                  <th className="px-6 py-4 text-left border-r border-blue-800">
                    Speciality
                  </th>

                  <th className="px-6 py-4 text-center border-r border-blue-800">
                    Visiting Fee
                  </th>

                  <th className="px-6 py-4 text-center border-r border-blue-800">
                    Availability
                  </th>

                  <th className="px-6 py-4 text-center border-r border-blue-800">
                    Note
                  </th>

                  <th className="px-6 py-4 text-center">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>

                {doctorsList.map((doctor, index) => (

                  <tr
                    key={index}
                    className="border-b hover:bg-blue-50 transition"
                  >

                    <td className="px-6 py-4 font-medium border-r border-gray-300">
                      {doctor.name}
                    </td>

                    <td className="px-6 py-4 border-r border-gray-300">
                      {doctor.speciality}
                    </td>

                    <td className="px-6 py-4 text-center font-semibold text-blue-950 border-r border-gray-300">
                      ₹ {doctor.fee}
                    </td>

                    <td className="px-6 py-4 text-center border-r border-gray-300">
                      {doctor.availability}
                      <br />
                      <span className="text-sm text-gray-500">
                        {doctor.timeSlot}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-center text-red-600 border-r border-gray-300">
                      {doctor.note}
                    </td>

                    <td className="px-6 py-4 text-center">

                      <button
                        onClick={() =>
                          navigate('/booking', {
                            state: {
                              doctorName: doctor.name,
                              consultationFee: doctor.fee,
                              timeSlot: doctor.timeSlot,
                            },
                          })
                        }
                        className="bg-blue-950 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition cursor-pointer"
                      >
                        Book Appointment
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
};

export default DoctorsList;