import { useState } from "react";
import { InputBox } from "./Components/Index";
import useCurrencyInfo from "./Hooks/useCurrencyinfo";
import "./App.css";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const { data: currencyInfo, loading, error } = useCurrencyInfo(from);

  const options = currencyInfo ? Object.keys(currencyInfo) : [];

  const convert = () => {
    if (currencyInfo && currencyInfo[to]) {
      setConvertedAmount(amount * currencyInfo[to]);
    }
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount || 0);
    setConvertedAmount(amount || 0);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `
          radial-gradient(circle at 25% 75%, 
            rgba(14, 165, 233, 0.25), transparent 60%),
          radial-gradient(circle at 75% 25%, 
            rgba(59, 130, 246, 0.2), transparent 60%),
          url('https://img.freepik.com/free-vector/digital-money-transfer-techno-concept-background-with-circuit-diagram_1017-58885.jpg?ga=GA1.1.891311830.1775820988&semt=ais_hybrid&w=740&q=80')
        `,
      }}
    >
      <div className="w-full max-w-lg px-4">
        {/* Glass Card */}
        <div className="glass-card rounded-xl p-6 shadow-xl">
          <h1 className="text-2xl font-semibold text-gray-800 mb-1 text-center">
            Currency Converter
          </h1>
          <p className="text-sm text-gray-600 text-center mb-6">
            Convert currencies in real time
          </p>

          {loading && (
            <p className="text-center text-sm text-blue-600 mb-4">Loading rates...</p>
          )}
          {error && (
            <p className="text-center text-sm text-red-600 mb-4">{error}</p>
          )}

          <form onSubmit={(e) => { e.preventDefault(); convert(); }}>
            {/* From */}
            <div className="w-full mb-4">
              <label className="input-label">From</label>
              <div className="input-box">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  placeholder="Enter amount"
                  className="input-amount"
                />
                <select
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="input-select"
                >
                  {options.map((currency) => (
                    <option key={currency} value={currency}>
                      {currency}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <div className="relative w-full h-8 mb-4">
              <button
                type="button"
                onClick={swap}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white rounded-full bg-blue-600 text-white px-4 py-2 shadow-md hover:bg-blue-700 transition-colors"
              >
                ↔ Swap
              </button>
            </div>

            {/* To */}
            <div className="w-full mb-6">
              <label className="input-label">To</label>
              <div className="input-box">
                <input
                  type="text"
                  value={convertedAmount.toFixed(2)}
                  disabled
                  className="input-amount"
                  placeholder="Converted amount"
                />
                <select
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="input-select"
                >
                  {options.map((currency) => (
                    <option key={currency} value={currency}>
                      {currency}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-xl shadow-md transition-all duration-200"
            >
              Convert {from} → {to}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;