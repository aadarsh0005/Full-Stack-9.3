import React, { useEffect, useState } from 'react';

export default function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(process.env.REACT_APP_API_URL + "/api")
      .then(res => res.json())
      .then(data => setMessage(data.message));
  }, []);

  return (
    <h1 style={{textAlign:'center', marginTop:'50px'}}>
      {message || "Connecting to backend..."}
    </h1>
  );
}
