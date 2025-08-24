import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Api/axiosConfig";

export default function AddFood() {
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category || !quantity) {
      setMessage("Please fill all fields.");
      return;
    }

    try {
      await api.post("/api/donations/add", { category, quantity });
      setMessage("Food posted successfully!");
      setCategory("");
      setQuantity("");
    } catch (err) {
      console.error(err);
      setMessage("Error posting food.");
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-semibold mb-6 text-green-700">Add Food Donation</h2>

        {message && <p className="mb-4 text-sm text-red-500">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="">Select Category</option>
              <option value="Vegetables">Vegetables</option>
              <option value="Fruits">Fruits</option>
              <option value="Grains">Grains</option>
              <option value="Dairy">Dairy</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium">Quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity"
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700"
          >
            Post Donation
          </button>

          <button
            type="button"
            onClick={() => navigate("/helper-dashboard")}
            className="w-full mt-2 bg-gray-300 text-black px-4 py-2 rounded-lg shadow hover:bg-gray-400"
          >
            Back to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
