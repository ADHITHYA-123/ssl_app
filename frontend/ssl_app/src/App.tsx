import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [backendMessage, setBackendMessage] = useState("");

  // Fetch the message from backend when component loads
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/message")
      .then((res) => {
        setBackendMessage(res.data.message);
      })
      .catch((err) => {
        console.error(err);
        setBackendMessage("Error connecting to backend");
      });
  }, []);

  return (
    <div className="p-6 flex flex-col items-center gap-4">
      <p className="bg-red-100 p-2 rounded-md text-lg font-semibold">
        Frontend + Backend Connection
      </p>

      <p className="text-blue-700 font-medium">
        Message from backend:{" "}
        <span className="font-bold">{backendMessage}</span>
      </p>
    </div>
  );
};

export default App;
