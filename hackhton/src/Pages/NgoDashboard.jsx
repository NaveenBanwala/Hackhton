import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Api/axiosConfig";

export default function NgoDashboard() {
  const [profileData, setProfileData] = useState({});
  const [foodRequests, setFoodRequests] = useState([]);
  const [historyData, setHistoryData] = useState([]);
  const [activeTab, setActiveTab] = useState("requests"); // requests, profile, history, complaint

  const [complaintOrg, setComplaintOrg] = useState("");
  const [complaintIssue, setComplaintIssue] = useState("");
  const [complaintStatus, setComplaintStatus] = useState("");

  const navigate = useNavigate();

  // Fetch NGO profile on mount
  useEffect(() => {
    api.get("/api/ngo/profile")
      .then(res => setProfileData(res.data))
      .catch(err => console.error("Error fetching profile:", err));

    fetchFoodRequests();
    fetchHistory();
  }, []);

  const fetchFoodRequests = () => {
    api.get("/api/ngo/food-requests")
      .then(res => setFoodRequests(res.data))
      .catch(err => console.error("Error fetching food requests:", err));
  };

  const fetchHistory = () => {
    api.get("/api/ngo/donation-history")
      .then(res => setHistoryData(res.data))
      .catch(err => console.error("Error fetching history:", err));
  };

  // Submit Complaint
  const submitComplaint = (e) => {
    e.preventDefault();
    if (!complaintOrg || !complaintIssue) {
      setComplaintStatus("Please fill all fields.");
      return;
    }

    api.post("/api/ngo/complaint", {
      organizationName: complaintOrg,
      issue: complaintIssue
    })
      .then(res => {
        setComplaintStatus("Complaint submitted successfully!");
        setComplaintOrg("");
        setComplaintIssue("");
      })
      .catch(err => {
        console.error("Error submitting complaint:", err);
        setComplaintStatus("Error submitting complaint. Try again.");
      });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-green-700 text-white p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-8">NGO Menu</h2>
          <ul className="space-y-4">
            <li>
              <button
                className={`w-full text-left hover:text-green-200 ${activeTab === "profile" ? "font-semibold" : ""}`}
                onClick={() => setActiveTab("profile")}
              >
                Profile
              </button>
            </li>
            <li>
              <button
                className={`w-full text-left hover:text-green-200 ${activeTab === "requests" ? "font-semibold" : ""}`}
                onClick={() => setActiveTab("requests")}
              >
                Received Food Requests
              </button>
            </li>
            <li>
              <button
                className={`w-full text-left hover:text-green-200 ${activeTab === "history" ? "font-semibold" : ""}`}
                onClick={() => setActiveTab("history")}
              >
                History
              </button>
            </li>
            <li>
              <button
                className={`w-full text-left hover:text-green-200 ${activeTab === "complaint" ? "font-semibold" : ""}`}
                onClick={() => setActiveTab("complaint")}
              >
                Submit Complaint
              </button>
            </li>
          </ul>
        </div>
        <div>
          <button
            className="bg-green-800 px-4 py-2 rounded-lg shadow hover:bg-green-900 w-full"
            onClick={() => navigate("/login")}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Profile Tab */}
        {activeTab === "profile" && (
          <section className="bg-white shadow-md rounded-xl p-6 mb-10">
            <h2 className="text-xl font-semibold mb-4 text-green-700">NGO Profile</h2>
            <div className="space-y-2">
              <p><span className="font-semibold">Name:</span> {profileData.name}</p>
              <p><span className="font-semibold">Email:</span> {profileData.email}</p>
              <p><span className="font-semibold">Location:</span> {profileData.location}</p>
              <p><span className="font-semibold">Contact:</span> {profileData.contact}</p>
            </div>
          </section>
        )}

        {/* Received Food Requests Tab */}
        {activeTab === "requests" && (
          <section className="bg-white shadow-md rounded-xl p-6 mb-10">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Received Food Requests</h2>
            {foodRequests.length > 0 ? (
              <ul className="space-y-4">
                {foodRequests.map((request, index) => (
                  <li key={index} className="p-4 border rounded-lg hover:bg-green-50">
                    <p><span className="font-semibold">Helper:</span> {request.helperName}</p>
                    <p><span className="font-semibold">Food Item:</span> {request.item}</p>
                    <p><span className="font-semibold">Quantity:</span> {request.quantity}</p>
                    <p><span className="font-semibold">Date:</span> {request.date}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No requests received yet.</p>
            )}
          </section>
        )}

        {/* History Tab */}
        {activeTab === "history" && (
          <section className="bg-white shadow-md rounded-xl p-6 mb-10">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Donation History</h2>
            {historyData.length > 0 ? (
              <ul className="space-y-4">
                {historyData.map((item, index) => (
                  <li key={index} className="p-4 border rounded-lg hover:bg-green-50">
                    <p><span className="font-semibold">Helper:</span> {item.helperName}</p>
                    <p><span className="font-semibold">Food Item:</span> {item.item}</p>
                    <p><span className="font-semibold">Quantity:</span> {item.quantity}</p>
                    <p><span className="font-semibold">Date:</span> {item.date}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No donation history found.</p>
            )}
          </section>
        )}

        {/* Complaint Tab */}
        {activeTab === "complaint" && (
          <section className="bg-white shadow-md rounded-xl p-6 mb-10">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Submit Complaint</h2>
            <form onSubmit={submitComplaint} className="space-y-4">
              <div>
                <label className="block font-semibold mb-1">Organization Name:</label>
                <input
                  type="text"
                  value={complaintOrg}
                  onChange={(e) => setComplaintOrg(e.target.value)}
                  className="w-full border px-3 py-2 rounded-md"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Issue:</label>
                <textarea
                  value={complaintIssue}
                  onChange={(e) => setComplaintIssue(e.target.value)}
                  className="w-full border px-3 py-2 rounded-md"
                  rows={4}
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-green-700 text-white px-4 py-2 rounded-md hover:bg-green-800"
              >
                Submit
              </button>
            </form>
            {complaintStatus && <p className="mt-3 text-gray-700">{complaintStatus}</p>}
          </section>
        )}
      </main>
    </div>
  );
}
