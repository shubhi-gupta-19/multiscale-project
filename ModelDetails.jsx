import { useState } from "react";

function Alert() {
  const [form, setForm] = useState({
    temp: "",
    humidity: "",
    demand: "",
    solar: "",
    wind: "",
    hour: "",
  });

  const [data, setData] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePredict = async () => {
    if (
      !form.temp ||
      !form.humidity ||
      !form.demand ||
      !form.solar ||
      !form.wind ||
      !form.hour
    ) {
      alert("Please fill all fields");
      return;
    }

    const res = await fetch("http://localhost:5000/lstm-latest", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        temp: parseFloat(form.temp),
        humidity: parseFloat(form.humidity),
        demand: parseFloat(form.demand),
        solar: parseFloat(form.solar),
        wind: parseFloat(form.wind),
        hour: parseFloat(form.hour),
      }),
    });

    const result = await res.json();
    setData(result);

    if (result.alert !== "NORMAL") {
      setShowPopup(true);
    }
  };

  const getColor = (alert) => {
    if (alert === "CRITICAL") return "text-red-600";
    if (alert === "WARNING") return "text-orange-500";
    if (alert === "WATCH") return "text-yellow-500";
    return "text-green-600";
  };

  const getAlertStyle = (alert) => {
    if (alert === "CRITICAL") {
      return "bg-red-100 border-red-500 text-red-700";
    }
    if (alert === "WARNING") {
      return "bg-yellow-100 border-yellow-500 text-yellow-700";
    }
    if (alert === "WATCH") {
      return "bg-blue-100 border-blue-500 text-blue-700";
    }
    return "bg-green-100 border-green-500 text-green-700";
  };

  return (
    <div className="min-h-screen bg-[#e8f1ee] flex flex-col items-center pt-24">
      {/* INPUT CARD */}
      <div className="w-full max-w-lg bg-white p-8 shadow-md rounded-lg">
        <h1 className="text-2xl font-semibold text-center text-[#0f766e] mb-6">
          Grid Stress Analyzer
        </h1>

        <div className="space-y-4">
          <input
            name="temp"
            placeholder="Temperature (°C)"
            onChange={handleChange}
            className="w-full p-3 border border-gray-400 rounded-md focus:outline-none focus:border-[#0f766e]"
          />
          <input
            name="humidity"
            placeholder="Humidity (%)"
            onChange={handleChange}
            className="w-full p-3 border border-gray-400 rounded-md focus:outline-none focus:border-[#0f766e]"
          />
          <input
            name="demand"
            placeholder="Demand (MW)"
            onChange={handleChange}
            className="w-full p-3 border border-gray-400 rounded-md focus:outline-none focus:border-[#0f766e]"
          />
          <input
            name="solar"
            placeholder="Solar Generation (MW)"
            onChange={handleChange}
            className="w-full p-3 border border-gray-400 rounded-md focus:outline-none focus:border-[#0f766e]"
          />

          <input
            name="wind"
            placeholder="Wind Generation (MW)"
            onChange={handleChange}
            className="w-full p-3 border border-gray-400 rounded-md focus:outline-none focus:border-[#0f766e]"
          />

          <input
            name="hour"
            placeholder="Hour (0–23)"
            onChange={handleChange}
            className="w-full p-3 border border-gray-400 rounded-md focus:outline-none focus:border-[#0f766e]"
          />
        </div>

        <button
          onClick={handlePredict}
          className="mt-6 w-full bg-[#0f766e] text-white py-3 font-medium rounded-md
                     transition duration-200
                     hover:bg-[#0b5e57] hover:shadow-md
                     active:scale-[0.98]"
        >
          Analyze Grid
        </button>
      </div>

      {/* RESULT CARD */}
      {data && (
        <div className="mt-8 w-full max-w-lg bg-white p-6 shadow-md text-center rounded-lg">
          <h2 className="font-semibold mb-3">Prediction Result</h2>

          <p>
            <b>Actual Load:</b> {data.actual}
          </p>
          <p>
            <b>Predicted Load:</b> {data.predicted}
          </p>
          <p>
            <b>Deviation:</b> {data.error}
          </p>

          <p className={`mt-2 font-bold ${getColor(data.alert)}`}>
            {data.alert}
          </p>
        </div>
      )}

      {/* COLORED POPUP */}
      {showPopup && data && (
        <div
          className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                      px-8 py-6 shadow-lg text-center w-[380px] border-l-4 rounded-lg 
                      ${getAlertStyle(data.alert)}`}
        >
          <h2 className="text-lg font-bold mb-2">{data.alert}</h2>

          <p className="mb-4">Grid is under abnormal stress conditions.</p>

          <button
            onClick={() => setShowPopup(false)}
            className="bg-[#0f766e] text-white px-5 py-2 rounded-md hover:bg-[#0b5e57]"
          >
            OK
          </button>
        </div>
      )}
    </div>
  );
}

export default Alert;
