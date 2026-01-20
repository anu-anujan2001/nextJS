"use client"

import React, { useState } from 'react';

export default function Page() {
  const [inputs, setInputs] = useState({});
  const [message, setMessage] = useState("");

  const handleInputs = (e) => {
    setInputs(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + "/enquiry",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(inputs)
      }
    );

    const data = await res.json();
    setMessage(data.message);
    setInputs({});
    setTimeout(()=>{
      setMessage("");
    },3000)
  };

  return (
    <div>
      <main className="container mx-auto px-4 py-6">
        <h2 className="text-4xl font-bold mb-4">Contact Us</h2>

        <form className="w-full max-w-lg" onSubmit={handleSubmit}>
          <div className="flex items-center mb-4">
            <label className="w-1/4">Name:</label>
            <input
              type="text"
              name="name"
              onChange={handleInputs}
              value={inputs.name || ""}
              className="border rounded px-2 py-1 w-3/4"
            />
          </div>

          <div className="flex items-center mb-4">
            <label className="w-1/4">Email:</label>
            <input
              type="email"
              name="email"
              onChange={handleInputs}
              value={inputs.email || ""}
              className="border rounded px-2 py-1 w-3/4"
            />
          </div>

          <div className="flex items-center mb-4">
            <label className="w-1/4">Message:</label>
            <textarea
              name="message"
              onChange={handleInputs}
              value={inputs.message || ""}
              className="border rounded px-2 py-1 w-3/4"
              rows="4"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
          >
            Submit
          </button>
        </form>

        {message && <p className="mt-4 text-green-600">{message}</p>}
      </main>
    </div>
  );
}
