import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { useNavigate } from "react-router-dom"; 
import api from "../Api/axiosConfig";

const COLORS = ["#2ecc71", "#27ae60", "#1abc9c", "#16a085", "#00b894"];

export default function HelperDashboard() {
  const [donationData, setDonationData] = useState([]);
  const [nearbyNgos, setNearbyNgos] = useState([]);
  const [complaint, setComplaint] = useState(""); // Complaint state
  const [complaintStatus, setComplaintStatus] = useState(""); // For feedback
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/api/donations/stats")
      .then(res => setDonationData(res.data))
      .catch(err => console.error("Error fetching donation stats:", err));

    api.get("/api/ngos/nearby")
      .then(res => setNearbyNgos(res.data))
      .catch(err => console.error("Error fetching nearby NGOs:", err));
  }, []);

  // Handle complaint submission
  const handleComplaintSubmit = () => {
    if (!complaint.trim()) {
      setComplaintStatus("Complaint cannot be empty.");
      return;
    }
    api.post("/api/complaints", { complaint })
      .then(res => {
        setComplaintStatus("Complaint submitted successfully!");
        setComplaint(""); // Clear input
      })
      .catch(err => {
        console.error(err);
        setComplaintStatus("Error submitting complaint. Try again.");
      });
  };

  return (
    <div className="flex w-full min-h-screen bg-gray-50">
      {/* Left Sidebar */}
      <aside className="w-64 bg-green-600 text-white p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-8">Helper Menu</h2>
          <ul className="space-y-4">
            <li>
              <button
                className="w-full text-left hover:text-green-200"
                onClick={() => navigate("/helper/profile")}
              >
                Profile
              </button>
            </li>
            <li>
              <button
                className="w-full text-left hover:text-green-200"
                onClick={() => navigate("/add-food")}
              >
                Add Food
              </button>
            </li>
            <li>
              <button
                className="w-full text-left hover:text-green-200"
                onClick={() => navigate("/history")}
              >
                History
              </button>
            </li>
          </ul>
        </div>

        <div>
          <button
            className="bg-green-700 px-4 py-2 rounded-lg shadow hover:bg-green-800 w-full"
            onClick={() => navigate("/login")}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Pie Chart Section */}
        <section className="bg-white shadow-md rounded-xl p-6 mb-10">
          <h2 className="text-xl font-semibold mb-4 text-green-700">
            PieChart Section - Donations
          </h2>
          {donationData.length > 0 ? (
            <PieChart width={400} height={300}>
              <Pie
                data={donationData}
                dataKey="value"
                nameKey="type"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#2ecc71"
                label
              >
                {donationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          ) : (
            <p className="text-gray-500">Loading donation data...</p>
          )}
        </section>

        {/* Nearby NGOs Section */}
        <section className="bg-white shadow-md rounded-xl p-6 mb-10">
          <h2 className="text-xl font-semibold mb-4 text-green-700">
            Nearby NGOs Who Raised Requests
          </h2>
          {nearbyNgos.length > 0 ? (
            <ul className="space-y-3">
              {nearbyNgos.map((ngo, index) => (
                <li key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-green-50">
                  <div>
                    <p className="font-medium">{ngo.name}</p>
                    <p className="text-sm text-gray-600">{ngo.location}</p>
                  </div>
                  <button className="bg-green-600 text-white px-3 py-1 rounded-lg shadow hover:bg-green-700">
                    View
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No NGOs found nearby.</p>
          )}
        </section>

        {/* Complaint Section */}
        <section className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-green-700">
            Submit a Complaint
          </h2>
          <textarea
            className="w-full border border-gray-300 rounded-lg p-3 mb-3"
            rows={4}
            placeholder="Mention the organization and the issue..."
            value={complaint}
            onChange={(e) => setComplaint(e.target.value)}
          ></textarea>
          <button
            className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700"
            onClick={handleComplaintSubmit}
          >
            Submit
          </button>
          {complaintStatus && <p className="mt-2 text-sm text-gray-700">{complaintStatus}</p>}
        </section>
      </main>
    </div>
  );
}
