import React, { useState } from 'react';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const Contact = () => {


  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");


  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!fullName.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!email.trim()) {
      alert("Please enter your email");
      return;
    }

    if (!phoneNumber.trim()) {
      alert("Please enter your phone number");
      return;
    }

    if (!message.trim()) {
      alert("Please enter your message");
      return;
    }

    try {

      const response = await fetch(
        "http://localhost:1234/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName,
            email,
            phoneNumber,
            message,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Message sent successfully!");

      setFullName("");
      setEmail("");
      setPhoneNumber("");
      setMessage("");

    } catch (error) {

      alert("Server error. Please try again.");

    }

  };

  return (<div className="min-h-screen bg-gray-100 py-12 px-6"> <div className="max-w-6xl mx-auto">


    {/* Heading */}
    <div className="text-center mb-12">
      <h1 className="text-4xl font-bold text-blue-950 mb-4">
        Contact MedZone
      </h1>

      <p className="text-gray-600 text-lg">
        We'd love to hear from you. Reach out to us for medicine
        inquiries, doctor appointments, or general healthcare support.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-10">

      {/* Contact Information */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">

        <h2 className="text-2xl font-bold text-blue-950 mb-8">
          Contact Information
        </h2>

        <div className="space-y-8">

          {/* Address */}
          <div className="flex items-start gap-4">

            <LocationOnIcon
              sx={{
                fontSize: 30,
                color: "#172554",
              }}
            />

            <div>
              <h3 className="font-semibold text-lg text-blue-950 mb-1">
                Address
              </h3>

              <p className="text-gray-700 leading-7">
                MedZone Healthcare
                <br />
                123 Health Avenue,
                <br />
                Kolkata, West Bengal 700001,
                <br />
                India
              </p>
            </div>

          </div>

          {/* Phone */}
          <div className="flex items-start gap-4">

            <PhoneIcon
              sx={{
                fontSize: 28,
                color: "#172554",
              }}
            />

            <div>
              <h3 className="font-semibold text-lg text-blue-950 mb-1">
                Phone
              </h3>

              <p className="text-gray-700">
                +91 98765 43210
              </p>
            </div>

          </div>

          {/* Email */}
          <div className="flex items-start gap-4">

            <EmailIcon
              sx={{
                fontSize: 28,
                color: "#172554",
              }}
            />

            <div>
              <h3 className="font-semibold text-lg text-blue-950 mb-1">
                Email
              </h3>

              <p className="text-gray-700">
                support@medzone.com
              </p>
            </div>

          </div>

          {/* Business Hours */}
          <div className="flex items-start gap-4">

            <AccessTimeIcon
              sx={{
                fontSize: 28,
                color: "#172554",
              }}
            />

            <div>
              <h3 className="font-semibold text-lg text-blue-950 mb-1">
                Business Hours
              </h3>

              <p className="text-gray-700">
                Monday - Saturday: 8:00 AM - 10:00 PM
              </p>

              <p className="text-gray-700">
                Sunday: 9:00 AM - 8:00 PM
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Contact Form */}
      <div className="bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-blue-950 mb-6">
          Send Us a Message
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block font-medium mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-950"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-950"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Phone Number
            </label>
            <input
              type="text"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-950"
            />
          </div>
          <div>
            <label className="block font-medium mb-2">
              Message
            </label>

            <div className="border border-gray-300 rounded-lg overflow-hidden">

              <textarea
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="w-full px-4 py-3 focus:outline-none resize-none"
              ></textarea>

              {/* Attachment Toolbar */}
              <div className="flex items-center justify-between px-4 py-3 bg-white">

                <div className="flex items-center gap-5">

                  <label className="flex items-center gap-2 cursor-pointer text-gray-500 hover:text-blue-950 transition">
                    <AttachFileIcon sx={{ fontSize: 22 }} />

                    <input
                      type="file"
                      className="hidden"
                    />
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-gray-500 hover:text-blue-950 transition">
                    <PhotoLibraryIcon sx={{ fontSize: 22 }} />

                    <input
                      type="file"
                      accept="image/*,video/*"
                      multiple
                      className="hidden"
                    />
                  </label>

                </div>

              </div>

            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-950 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-800 transition cursor-pointer"
          >
            Send Message
          </button>

        </form>

      </div>

    </div>

    {/* Footer Banner */}
    <div className="mt-12 bg-blue-950 text-white rounded-2xl p-8 text-center">
      <h2 className="text-2xl font-bold mb-3">
        MedZone Healthcare
      </h2>

      <p className="text-lg">
        Caring for Your Health, Every Day.
      </p>
    </div>

  </div>
  </div>


  );
};

export default Contact;
