import React from 'react';

const Bill = ({
  customerName,
  mobileNumber,
  whatsappAvailable,
  email,
  medicines = [],
  doctor = null,
  paymentMethod,
  totalAmount,
  appointmentDate,   // ✅ add this
  appointmentTime,   // ✅ add this
}) => {
  return (
    <div
      style={{
        background: 'white',
        padding: '40px',
        width: '900px',
        color: 'black',
        fontFamily: 'Arial, sans-serif',
        fontSize: '16px',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1
          style={{
            fontSize: '36px',
            fontWeight: 'bold',
            color: '#172554',
            margin: 0,
          }}
        >
          MedZone Healthcare
        </h1>

        <p style={{ color: '#666', marginTop: '8px' }}>
          {doctor
            ? 'Doctor Appointment Receipt'
            : 'Medicine Purchase Invoice'}
        </p>
      </div>

      <hr style={{ borderColor: '#ccc', marginBottom: '30px' }} />

      {/* Customer Details */}
      <div style={{ marginBottom: '30px' }}>
        <h2
          style={{
            fontSize: '20px',
            fontWeight: 'bold',
            borderBottom: '1px solid #ccc',
            paddingBottom: '8px',
            marginBottom: '16px',
          }}
        >
          Customer Details
        </h2>

        <p>
          <strong>Name:</strong> {customerName}
        </p>

        <p style={{ marginTop: '8px' }}>
          <strong>Mobile Number:</strong> {mobileNumber}
        </p>

        <p style={{ marginTop: '8px' }}>
          <strong>WhatsApp Available:</strong>{' '}
          {whatsappAvailable ? 'Yes' : 'No'}
        </p>

        <p style={{ marginTop: '8px' }}>
          <strong>Email:</strong> {email || 'Not Provided'}
        </p>
      </div>

      {/* Doctor Appointment */}
      {doctor && (
        <div style={{ marginBottom: '30px' }}>
          <h2
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              borderBottom: '1px solid #ccc',
              paddingBottom: '8px',
              marginBottom: '16px',
            }}
          >
            Appointment Details
          </h2>

          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
            }}
          >
            <thead>
              <tr style={{ background: '#172554', color: 'white' }}>
                <th
                  style={{
                    border: '1px solid #ccc',
                    padding: '12px',
                    textAlign: 'left',
                  }}
                >
                  Doctor
                </th>

                <th
                  style={{
                    border: '1px solid #ccc',
                    padding: '12px',
                    textAlign: 'center',
                  }}
                >
                  Consultation Fee
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td
                  style={{
                    border: '1px solid #ccc',
                    padding: '12px',
                  }}
                >
                  {doctor.name}
                </td>

                <td
                  style={{
                    border: '1px solid #ccc',
                    padding: '12px',
                    textAlign: 'center',
                  }}
                >
                  ₹ {doctor.fee}
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #ccc', padding: '12px' }}>
                  <strong>Appointment Date</strong>
                </td>
                <td style={{ border: '1px solid #ccc', padding: '12px', textAlign: 'center' }}>
                  {appointmentDate}
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #ccc', padding: '12px' }}>
                  <strong>Appointment Time</strong>
                </td>
                <td style={{ border: '1px solid #ccc', padding: '12px', textAlign: 'center' }}>
                  {appointmentTime}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Medicines */}
      {medicines.length > 0 && (
        <div style={{ marginBottom: '30px' }}>
          <h2
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              borderBottom: '1px solid #ccc',
              paddingBottom: '8px',
              marginBottom: '16px',
            }}
          >
            Purchased Medicines
          </h2>

          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
            }}
          >
            <thead>
              <tr style={{ background: '#172554', color: 'white' }}>
                <th
                  style={{
                    border: '1px solid #ccc',
                    padding: '12px',
                    textAlign: 'left',
                  }}
                >
                  Medicine
                </th>

                <th
                  style={{
                    border: '1px solid #ccc',
                    padding: '12px',
                    textAlign: 'center',
                  }}
                >
                  Quantity
                </th>

                <th
                  style={{
                    border: '1px solid #ccc',
                    padding: '12px',
                    textAlign: 'center',
                  }}
                >
                  Unit Price
                </th>

                <th
                  style={{
                    border: '1px solid #ccc',
                    padding: '12px',
                    textAlign: 'center',
                  }}
                >
                  Subtotal
                </th>
              </tr>
            </thead>

            <tbody>
              {medicines.map((medicine, index) => (
                <tr
                  key={index}
                  style={{
                    background:
                      index % 2 === 0 ? '#f9f9f9' : 'white',
                  }}
                >
                  <td
                    style={{
                      border: '1px solid #ccc',
                      padding: '12px',
                    }}
                  >
                    {medicine.name}
                  </td>

                  <td
                    style={{
                      border: '1px solid #ccc',
                      padding: '12px',
                      textAlign: 'center',
                    }}
                  >
                    {medicine.quantity}
                  </td>

                  <td
                    style={{
                      border: '1px solid #ccc',
                      padding: '12px',
                      textAlign: 'center',
                    }}
                  >
                    ₹ {medicine.price}
                  </td>

                  <td
                    style={{
                      border: '1px solid #ccc',
                      padding: '12px',
                      textAlign: 'center',
                    }}
                  >
                    ₹ {medicine.quantity * medicine.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Payment */}
      <div style={{ marginBottom: '30px' }}>
        <h2
          style={{
            fontSize: '20px',
            fontWeight: 'bold',
            borderBottom: '1px solid #ccc',
            paddingBottom: '8px',
            marginBottom: '16px',
          }}
        >
          Payment Details
        </h2>

        <p>
          <strong>Payment Method:</strong> {paymentMethod}
        </p>
      </div>

      {/* Total */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: '30px',
        }}
      >
        <div
          style={{
            background: '#f3f4f6',
            padding: '20px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
          }}
        >
          <h2
            style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#172554',
              margin: 0,
            }}
          >
            Total Amount: ₹ {totalAmount}
          </h2>
        </div>
      </div>

      <hr style={{ borderColor: '#ccc', marginBottom: '20px' }} />

      <div style={{ textAlign: 'center', color: '#888' }}>
        <p>
          Thank you for choosing MedZone Healthcare.
        </p>

        <p style={{ marginTop: '6px' }}>
          {doctor ? 'We wish you good health!' : 'Get Well Soon!'}
        </p>
      </div>
    </div>
  );
};

export default Bill;