import React, { useState } from "react";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! Welcome to FlockByZakariya Healthcare Chatbot.\nI can help you with:\n1. Book a doctor appointment\n2. Clinic timings\n3. Services offered\n(Type a number to continue)",
    },
  ]);
  const [input, setInput] = useState("");
  const [appointments, setAppointments] = useState([]);

  // Doctors data
  const doctors = {
    "Dr. Ahmed": ["Monday", "Wednesday", "Friday"],
    "Dr. Sara": ["Tuesday", "Thursday"],
  };

  const addMessage = (sender, text) => {
    setMessages((prev) => [...prev, { sender, text }]);
  };

  const handleUserInput = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    addMessage("user", userText);

    // Bot Logic
    if (userText === "1") {
      addMessage("bot", "Please enter your name to book an appointment:");
    } else if (userText === "2") {
      addMessage(
        "bot",
        "🕑 Our clinic is open Monday to Saturday, 9 AM to 6 PM."
      );
    } else if (userText === "3") {
      addMessage(
        "bot",
        "💊 We provide: General Checkups, Pediatrics, Dermatology, and Cardiology."
      );
    } else if (userText === "4") {
      addMessage(
        "bot",
        "👋 Thank you for using FlockByZakariya. Stay healthy!"
      );
    } else if (
      messages[messages.length - 1]?.text.includes("enter your name")
    ) {
      addMessage(
        "bot",
        `Hi ${userText}! Choose a doctor:\n1. Dr. Ahmed\n2. Dr. Sara`
      );
    } else if (
      messages[messages.length - 1]?.text.includes("Choose a doctor")
    ) {
      const doctorName = userText === "1" ? "Dr. Ahmed" : "Dr. Sara";
      addMessage(
        "bot",
        `${doctorName} is available on: ${doctors[doctorName].join(
          ", "
        )}\nEnter a day to book (e.g., Monday):`
      );
      localStorage.setItem("selectedDoctor", doctorName);
    } else if (
      messages[messages.length - 1]?.text.includes("Enter a day to book")
    ) {
      const doctorName = localStorage.getItem("selectedDoctor");
      if (doctorName && doctors[doctorName].includes(userText)) {
        const newAppointment = {
          doctor: doctorName,
          day: userText,
        };
        setAppointments((prev) => [...prev, newAppointment]);
        addMessage(
          "bot",
          `✅ Appointment booked with ${doctorName} on ${userText}.`
        );
      } else {
        addMessage(
          "bot",
          `❌ Sorry, the doctor is not available on ${userText}.`
        );
      }
    } else {
      addMessage(
        "bot",
        "❌ I didn’t understand that. Please type 1, 2, 3 or 4."
      );
    }

    setInput("");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 p-3">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-2 max-h-[50vh]">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-2 rounded-lg max-w-xs ${
                msg.sender === "bot"
                  ? "bg-blue-100 text-blue-800 self-start"
                  : "bg-green-100 text-green-800 self-end ml-auto"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>
        <form onSubmit={handleUserInput} className="flex border-t">
          <input
            type="text"
            className="flex-1 p-2 outline-none"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 rounded-r"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
