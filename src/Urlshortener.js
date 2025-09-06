import React, { useState } from "react";
import axios from "axios";

function App() {
  const [url, setUrl] = useState("");
  const [shortData, setShortData] = useState(null);

  const handle = () => {
    axios.post("http://localhost:5000/shorturls", { url })
      .then((res) => {
        setShortData(res.data);
      })
      .catch((err) => {
        console.error(err);
        alert("Error shortening URL");
      });
  };

  return (
    <div>
      <h2>URL Shortener</h2>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter long URL"
      />
      <button onClick={handle}>Shorten</button>

      {shortData && (
        <div>
          <p>
            Short Link:{" "}
            <a href={shortData.shortlink} target="_blank" rel="noreferrer">
              {shortData.shortlink}
            </a>
          </p>
          <p>Expiry: {shortData.expiry}</p>
        </div>
      )}
    </div>
  );
}

export default App;