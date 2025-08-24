import { useEffect, useState } from "react";
import api from "../Api/axiosConfig";

export default function HelperProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get("/api/helper/profile")
      .then(res => setProfile(res.data))
      .catch(err => console.error("Error fetching profile:", err));
  }, []);

  if (!profile) {
    return <p className="p-6 text-gray-500">Loading profile...</p>;
  }

  return (
    <div className="w-[75%] mx-auto mt-10 bg-white shadow-md rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-6 text-green-700">My Profile</h2>
      <div className="space-y-4">
        <p><span className="font-semibold">Name:</span> {profile.name}</p>
        <p><span className="font-semibold">Email:</span> {profile.email}</p>
        <p><span className="font-semibold">Phone:</span> {profile.phone}</p>
        <p><span className="font-semibold">Address:</span> {profile.address}</p>
      </div>
    </div>
  );
}
