import { useEffect, useMemo, useState } from "react";
import {
  getDoctors,
  toggleDoctorStatus,
  deleteDoctor,
} from "../services/hospitalService";
import type { Doctor } from "../types";
import DoctorTable from "../components/DoctorTable";
import CreateDoctorModal from "../components/CreateDoctorModal";
import Button from "../../../shared/components/Button";
import StatsCard from "../components/StatsCards";
import { Plus, Search, Filter, Stethoscope, UserCheck, UserX } from "lucide-react";

const DoctorsPage = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "ACTIVE" | "INACTIVE">("ALL");

  const fetchDoctors = async () => {
    try {
      const data = await getDoctors();
      setDoctors(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch doctors", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleToggle = async (id: number) => {
    try {
      await toggleDoctorStatus(id);
      fetchDoctors();
    } catch {
      alert("Failed to toggle doctor status");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteDoctor(id);
      fetchDoctors();
    } catch {
      alert("Failed to delete doctor");
    }
  };

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "ALL" || doc.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [doctors, search, statusFilter]);

  const stats = {
    total: doctors.length,
    active: doctors.filter((d) => d.status === "ACTIVE").length,
    inactive: doctors.filter((d) => d.status === "INACTIVE").length,
  };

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

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Doctors</h1>
          <p className="text-dark-400 text-sm mt-1">Manage your hospital's medical staff</p>
        </div>

        <Button onClick={() => setOpenModal(true)} icon={Plus}>
          Add Doctor
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          title="Total Doctors"
          value={stats.total}
          icon={Stethoscope}
          iconColor="text-primary-400"
          variant="primary"
        />
        <StatsCard
          title="Active Doctors"
          value={stats.active}
          icon={UserCheck}
          iconColor="text-emerald-400"
          variant="success"
        />
        <StatsCard
          title="Inactive Doctors"
          value={stats.inactive}
          icon={UserX}
          iconColor="text-red-400"
          variant="danger"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
          <input
            placeholder="Search doctors..."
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

        {/* Status Filter */}
        <div className="relative">
          <Filter size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "ALL" | "ACTIVE" | "INACTIVE")}
            className="
              pl-12 pr-10 py-3 appearance-none
              bg-dark-800/50 border border-dark-700/50 rounded-xl
              text-white cursor-pointer
              focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20
              transition-all duration-200
            "
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 12px center",
              backgroundSize: "16px",
            }}
          >
            <option value="ALL" className="bg-dark-800">All Status</option>
            <option value="ACTIVE" className="bg-dark-800">Active</option>
            <option value="INACTIVE" className="bg-dark-800">Inactive</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-dark-400">
        Showing <span className="text-white font-medium">{filteredDoctors.length}</span> of{" "}
        <span className="text-white font-medium">{doctors.length}</span> doctors
      </div>

      {/* Table */}
      <DoctorTable
        doctors={filteredDoctors}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />

      {/* Create Doctor Modal */}
      <CreateDoctorModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={fetchDoctors}
      />
    </div>
  );
};

export default DoctorsPage;
