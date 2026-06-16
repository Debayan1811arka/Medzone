import React from 'react';

const About = () => {
return ( <div className="min-h-screen bg-gray-100 py-12 px-6"> <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-10">


    <h1 className="text-4xl font-bold text-blue-950 text-center mb-8">
      About MedZone
    </h1>

    <p className="text-gray-700 text-lg leading-8 mb-6">
      MedZone is a modern healthcare and pharmacy management platform
      designed to make healthcare services more accessible, convenient,
      and efficient. Our goal is to bridge the gap between patients,
      pharmacies, and healthcare professionals through a simple and
      user-friendly digital experience.
    </p>

    <p className="text-gray-700 text-lg leading-8 mb-6">
      With MedZone, customers can browse and purchase medicines,
      schedule doctor appointments, manage healthcare information,
      and receive digital invoices—all from a single platform.
      We aim to save time while ensuring reliable access to
      healthcare services whenever they are needed.
    </p>

    <div className="grid md:grid-cols-3 gap-6 my-10">

      <div className="bg-blue-50 p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-bold text-blue-950 mb-3">
          Medicine Ordering
        </h2>
        <p className="text-gray-700">
          Easily search and purchase medicines with a smooth and
          secure ordering experience.
        </p>
      </div>

      <div className="bg-blue-50 p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-bold text-blue-950 mb-3">
          Doctor Appointments
        </h2>
        <p className="text-gray-700">
          Book appointments with experienced doctors and manage
          healthcare consultations online.
        </p>
      </div>

      <div className="bg-blue-50 p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-bold text-blue-950 mb-3">
          Digital Records
        </h2>
        <p className="text-gray-700">
          Generate and maintain digital receipts and healthcare
          records for future reference.
        </p>
      </div>

    </div>

    <h2 className="text-3xl font-bold text-blue-950 mb-4">
      Our Mission
    </h2>

    <p className="text-gray-700 text-lg leading-8 mb-8">
      Our mission is to provide a trustworthy healthcare ecosystem
      where patients can access medicines and medical services
      quickly, securely, and conveniently. We believe technology
      should simplify healthcare and improve the overall patient
      experience.
    </p>

    <div className="bg-blue-950 text-white rounded-xl p-8 text-center">
      <h2 className="text-2xl font-bold mb-3">
        MedZone Healthcare
      </h2>

      <p className="text-lg">
        Your Trusted Partner in Health & Wellness
      </p>
    </div>

  </div>
</div>

);
};

export default About;
