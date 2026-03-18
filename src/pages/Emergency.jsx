import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";

function Emergency() {
  const [status, setStatus] = useState("No Emergency");

  useEffect(() => {
    setInterval(() => {
      if (Math.random() < 0.2) {
        setStatus("🚑 Ambulance Detected!");
      } else {
        setStatus("No Emergency");
      }
    }, 2000);
  }, []);

  return (
    <>
      <Navbar />
      <h1>🚑 Emergency System</h1>
      <p>{status}</p>
    </>
  );
}

export default Emergency;