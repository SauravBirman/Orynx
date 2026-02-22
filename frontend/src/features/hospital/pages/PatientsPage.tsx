import { useEffect, useState, useMemo } from "react";
import { Search, Users, UserCheck, Activity, Mail, Phone, CreditCard } from "lucide-react";
import { getPatients } from "../services/hospitalService";
import type { Patient } from "../types";
import StatsCard from "../components/StatsCards";

const PatientsPage = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchPatients = async () => {
    try {
      const data = await getPatients();
      setPatients(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch patients", err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const filtered = useMemo(() => {
    return patients.filter(
      (p) =>
        p.name?.toLowerCase().includes(search.toLowerCase()) ||
        p.email?.toLowerCase().includes(search.toLowerCase()) ||
        p.healthId?.includes(search)
    );
  }, [patients, search]);

  const stats = {
    total: patients.length,
    active: patients.length,
    today: Math.floor(patients.length * 0.1) || 0,
  };

  // Loading State
  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-dark-800/50 rounded w-48" />
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-dark-800/50 rounded-2xl" />
          ))}
        </div>
        <div className="h-96 bg-dark-800/50 rounded-2xl" />
      </div>
    );
  }

  // Empty State
  if (patients.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-dark-800/50 flex items-center justify-center mb-6">
          <Users size={40} className="text-dark-500" />
        </div>
        <h2 className="text-xl font-semibold text-white mb-2">No Patients Found</h2>
        <p className="text-dark-400 text-sm">Patients will appear here once registered</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Patient Management</h1>
        <p className="text-dark-400 text-sm mt-1">View and manage all hospital patients</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          title="Total Patients"
          value={stats.total}
          icon={Users}
          iconColor="text-primary-400"
          variant="primary"
        />
        <StatsCard
          title="Active Patients"
          value={stats.active}
          icon={UserCheck}
          iconColor="text-emerald-400"
          variant="success"
        />
        <StatsCard
          title="New Today"
          value={stats.today}
          icon={Activity}
          iconColor="text-amber-400"
          variant="warning"
        />
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
        <input
          placeholder="Search patients by name, email, or health ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full pl-12 pr-4 py-3
            bg-dark-800/50 border border-dark-700/50 rounded-xl
            text-white placeholder-dark-400
            focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20
            transition-all duration-200
          "
        />
      </div>

      {/* Results Count */}
      <div className="text-sm text-dark-400">
        Showing <span className="text-white font-medium">{filtered.length}</span> of{" "}
        <span className="text-white font-medium">{patients.length}</span> patients
      </div>

      {/* Patients Table */}
      <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-700/50">
              <th className="text-left p-4 text-xs font-semibold text-dark-400 uppercase tracking-wider">
                Patient
              </th>
              <th className="text-left p-4 text-xs font-semibold text-dark-400 uppercase tracking-wider">
                Health ID
              </th>
              <th className="text-left p-4 text-xs font-semibold text-dark-400 uppercase tracking-wider hidden md:table-cell">
                Contact
              </th>
              <th className="text-left p-4 text-xs font-semibold text-dark-400 uppercase tracking-wider hidden lg:table-cell">
                Gender
              </th>
              <th className="text-left p-4 text-xs font-semibold text-dark-400 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700/30">
            {filtered.map((patient) => (
              <tr
                key={patient.id}
                className="hover:bg-dark-700/20 transition-colors duration-150"
              >
                {/* Patient Info */}
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center text-white font-semibold text-sm">
                      {patient.name?.charAt(0)?.toUpperCase() || "P"}
                    </div>
                    <div>
                      <p className="font-medium text-white">{patient.name || "Unknown"}</p>
                      <p className="text-xs text-dark-400 flex items-center gap-1 mt-0.5">
                        <Mail size={10} />
                        {patient.email || "No email"}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Health ID */}
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-dark-700/50 flex items-center justify-center">
                      <CreditCard size={14} className="text-dark-400" />
                    </div>
                    <span className="text-dark-200 font-mono text-sm">
                      {patient.healthId || "N/A"}
                    </span>
                  </div>
                </td>

                {/* Contact */}
                <td className="p-4 hidden md:table-cell">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-dark-700/50 flex items-center justify-center">
                      <Phone size={14} className="text-dark-400" />
                    </div>
                    <span className="text-dark-200">
                      {patient.mobile || "No phone"}
                    </span>
                  </div>
                </td>

                {/* Gender */}
                <td className="p-4 hidden lg:table-cell">
                  <span className="text-dark-200 capitalize">
                    {patient.gender?.toLowerCase() || "N/A"}
                  </span>
                </td>

                {/* Status */}
                <td className="p-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty Search Results */}
        {filtered.length === 0 && patients.length > 0 && (
          <div className="p-12 text-center">
            <Search size={40} className="mx-auto text-dark-500 mb-4" />
            <p className="text-dark-400">No patients match your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientsPage;
