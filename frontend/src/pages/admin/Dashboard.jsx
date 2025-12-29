import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Users, CalendarCheck, Briefcase } from "lucide-react";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_users: 0,
    total_bookings: 0,
    total_services: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/admin/stats");
        setStats(response.data.data); // Sesuaikan dengan struktur JSON backend Anda
      } catch (error) {
        console.error("Gagal ambil data stats:", error);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { label: "Total Pengguna", value: stats.total_users, icon: <Users />, color: "bg-blue-500" },
    { label: "Total Pesanan", value: stats.total_bookings, icon: <CalendarCheck />, color: "bg-green-500" },
    { label: "Paket Jasa", value: stats.total_services, icon: <Briefcase />, color: "bg-purple-500" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
            <div className={`p-4 rounded-lg text-white ${card.color} mr-4`}>
              {card.icon}
            </div>
            <div>
              <p className="text-gray-500 text-sm">{card.label}</p>
              <h3 className="text-2xl font-bold text-gray-800">{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Area kosong untuk grafik atau tabel terbaru nanti */}
      <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-64 flex items-center justify-center text-gray-400">
        Area Grafik Penjualan (Akan Datang)
      </div>
    </div>
  );
};

export default Dashboard;