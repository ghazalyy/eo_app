import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Calendar, LogOut, CheckCircle } from "lucide-react";
import api from "../../api/axios";

const Home = () => {
  const [services, setServices] = useState([]);
  
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return !!localStorage.getItem("token");
  });

  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingDate, setBookingDate] = useState("");
  const [eventName, setEventName] = useState("");
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get("/services");
        setServices(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchServices();
  }, []);

  const handleBookClick = (service) => {
    if (!isLoggedIn) {
      alert("Please login to book a service!");
      navigate("/login");
      return;
    }
    setSelectedService(service);
    setShowModal(true);
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    try {
      await api.post("/bookings", {
        event_name: eventName,
        event_date: new Date(bookingDate).toISOString(),
        service_id: selectedService.id,
      });
      alert("Booking Success! Wait for admin approval.");
      setShowModal(false);
      setEventName("");
      setBookingDate("");
    } catch (error) {
      alert("Booking failed.");
      console.error(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-2xl font-bold text-blue-600">EO Manager</h1>
            <div className="flex items-center gap-4">
              {isLoggedIn ? (
                <>
                  <Link to="/admin" className="text-gray-600 hover:text-blue-600 font-medium">Dashboard</Link>
                  <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg transition">
                    <LogOut size={18} /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium">Login</Link>
                  <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <header className="bg-blue-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Make Your Event Unforgettable</h1>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          Professional event organizer services for weddings, corporate events, and parties.
        </p>
        <a href="#services" className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition shadow-lg">
          Explore Packages
        </a>
      </header>

      <main id="services" className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Premium Packages</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 flex flex-col">
              <img 
                src={service.image_url || "https://via.placeholder.com/400x250"} 
                alt={service.name} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
                <p className="text-gray-500 text-sm mb-4 flex-1">{service.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-blue-600">
                    Rp {service.price.toLocaleString()}
                  </span>
                  <button 
                    onClick={() => handleBookClick(service)}
                    className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {services.length === 0 && (
          <p className="text-center text-gray-500 mt-10">No services available yet.</p>
        )}
      </main>

      {showModal && selectedService && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 relative">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Book: {selectedService.name}
            </h3>
            
            <form onSubmit={handleSubmitBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Name</label>
                <input 
                  type="text" 
                  required
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. Sarah's Wedding"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-2.5 text-gray-400" size={18} />
                  <input 
                    type="date" 
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full border rounded-lg p-2 pl-10 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition flex justify-center items-center gap-2"
                >
                  <CheckCircle size={18} /> Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;