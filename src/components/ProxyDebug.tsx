import React, { useEffect, useState } from 'react';

const ProxyDebug: React.FC = () => {
  const [ipInfo, setIpInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProxyInfo = async () => {
      try {
        const response = await fetch("https://proxycheck.io/v2/?key=public-o61e7r-151cm8-22151x&vpn=1&asn=1&risk=1");
        const data = await response.json();

        console.log("🔍 RAW RESPONSE:", data);

        const ipKey = Object.keys(data).find(k => k !== "status" && k !== "ip");

        if (ipKey && data[ipKey]) {
          console.log("🛡️ ProxyCheck result:", data[ipKey].proxy === "yes" ? "BLOCKED" : "ALLOWED");
          setIpInfo({ ip: ipKey, ...data[ipKey] });
        } else {
          console.warn("⚠️ Unexpected response structure:", data);
          setError("Unexpected response structure.");
        }
      } catch (err) {
        setError("Failed to fetch proxy info.");
      } finally {
        setLoading(false);
      }
    };

    fetchProxyInfo();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 py-12">
      <div className="max-w-2xl w-full bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">🧪 ProxyCheck Debugger</h2>
        {loading ? (
          <p className="text-gray-600">Checking your IP...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : ipInfo ? (
          <pre className="text-sm bg-gray-50 border rounded p-4 overflow-x-auto whitespace-pre-wrap">
            {JSON.stringify(ipInfo, null, 2)}
          </pre>
        ) : (
          <p className="text-gray-600">No data found.</p>
        )}
      </div>
    </div>
  );
};

export default ProxyDebug;
