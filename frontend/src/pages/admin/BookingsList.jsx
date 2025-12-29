import { useEffect, useState } from "react";
import { Check, X, Calendar } from "lucide-react";
import api from "../../api/axios";

const BookingsList = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await api.get("/bookings");
        setBookings(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchBookings();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await api.put(`/admin/bookings/${id}`, { status: newStatus });
      
      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking.id === id ? { ...booking, status: newStatus } : booking
        )
      );
    } catch (error) {
      console.error(error);
      alert("Failed to update status");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700 border-green-200";
      case "Rejected":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Incoming Bookings</h2>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Client</th>
              <th className="p-4 font-semibold text-gray-600">Event Detail</th>
              <th className="p-4 font-semibold text-gray-600">Package</th>
              <th className="p-4 font-semibold text-gray-600">Status</th>
              <th className="p-4 font-semibold text-gray-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-bold text-gray-800">{booking.User?.name || "Unknown"}</p>
                  <p className="text-sm text-gray-500">{booking.User?.email}</p>
                </td>
                <td className="p-4">
                  <p className="font-medium text-gray-800">{booking.event_name}</p>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <Calendar size={14} className="mr-1" />
                    {new Date(booking.event_date).toLocaleDateString()}
                  </div>
                </td>
                <td className="p-4 text-gray-600">
                  {booking.Service?.name}
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  {booking.status === "Pending" && (
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleUpdateStatus(booking.id, "Confirmed")}
                        className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition"
                      >
                        <Check size={16} />
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(booking.id, "Rejected")}
                        className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                  {booking.status !== "Pending" && (
                    <span className="text-gray-400 text-sm italic">Processed</span>
                  )}
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr>
                <td colSpan="5" className="p-8 text-center text-gray-400">
                  No bookings found yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookingsList;