'use client';
import { useState } from 'react';
import sha256 from 'crypto-js/sha256';
import { v4 as uuidv4 } from 'uuid';

export default function FormPage() {
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    mobile: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Unique ID generation
    const transactionId = "MT-" + uuidv4().toString(36).slice(-6);

    // Build payload object
    const payload = {
      merchantId: process.env.NEXT_PUBLIC_MERCHANT_ID,
      merchantTransactionId: transactionId,
      merchantUserId: "MUID-" + uuidv4().toString(36).slice(-6),
      amount: formData.amount,
      redirectUrl: "http://localhost:3000/form",
      redirectMode: "POST",
      callbackUrl: "http://localhost:3000/",
      mobileNumber: formData.mobile,
      paymentInstrument: {
        type: "PAY_PAGE",
      }
    };

    // Stringify payload and encode to Base64
    const dataPayload = JSON.stringify(payload);
    const dataBase64 = btoa(dataPayload);

    // Full URL with Base64 payload and salt key
    const fullURL = dataBase64 + "/pg/v1/pay" + process.env.NEXT_PUBLIC_SAMPLE_SALT_KEY;

    // Generate SHA256 hash and build checksum
    const dataSha256 = sha256(fullURL);
    const checksum = dataSha256 + "###" + process.env.NEXT_PUBLIC_SAMPLE_SALT_INDEX;

    // Debug logs
    console.log("Payload:", payload);
    console.log("Encoded Payload (Base64):", dataBase64);
    console.log("Checksum:", checksum);

    // Make the fetch call
    try {
      const response = await fetch("https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/pay", {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'X-VERIFY': checksum, // The checksum you created
        },
        body: JSON.stringify({ request: dataBase64 }), // Send the Base64-encoded payload
      });

      const output = await response.json(); // Parse the JSON response
      console.log(output); // Print the output to the console
    } catch (error) {
      console.error("Error making the fetch request:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-green-400">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Form with Unique ID Generator
        </h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Amount:</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">Mobile Number:</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
              pattern="[0-9]{10}" // ensures it's a 10 digit number
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
