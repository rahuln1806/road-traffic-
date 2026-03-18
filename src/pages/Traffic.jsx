import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

function Traffic() {
  const [data, setData] = useState({ n: 0, s: 0, e: 0, w: 0 });

  useEffect(() => {
    setInterval(() => {
      setData({
        n: Math.floor(Math.random() * 20),
        s: Math.floor(Math.random() * 20),
        e: Math.floor(Math.random() * 20),
        w: Math.floor(Math.random() * 20),
      });
    }, 1000);
  }, []);

  return (
    <>
      <Navbar />
      <h1>🚗 Traffic Monitoring</h1>
      <p>N: {data.n}</p>
      <p>S: {data.s}</p>
      <p>E: {data.e}</p>
      <p>W: {data.w}</p>
    </>
  );
}

export default Traffic;