import { useState, useEffect } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!currency) return;
    let cancelled = false;

    setLoading(true);
    setError(null);

    fetch(
      `https://v6.exchangerate-api.com/v6/${import.meta.env.VITE_API_KEY}/latest/${currency}`
    )
      .then((res) => res.json())
      .then((res) => {
        if (cancelled) return;
        if (res.result === "success") {
          setData(res.conversion_rates
);
        } else {
          setError(res["error-type"]);
        }
        console.log(res);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
      

    return () => { cancelled = true; };
  }, [currency]);

  return { data, loading, error };  
}

export default useCurrencyInfo;