import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {

  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center h-[80vh]">

      <h1 className="typing-text text-6xl font-bold text-blue-950 mb-16">
        Welcome to MedZone
      </h1>

      <div className="flex gap-10">

        <button
          onClick={() => navigate('/buying')}
          className="bg-blue-950 text-white px-8 py-3 rounded-md text-lg hover:bg-blue-800 transition"
        >
          Buy Medicines
        </button>

        <button
          onClick={() => navigate('/booking')}
          className="bg-blue-950 text-white px-8 py-3 rounded-md text-lg hover:bg-blue-800 transition"
        >
          Book Appointment
        </button>

      </div>

    </div>
  );
};

export default Home;