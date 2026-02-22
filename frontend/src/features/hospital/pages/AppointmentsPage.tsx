import { useEffect, useMemo, useState } from "react";
import { getAppointments, cancelAppointment } from "../services/hospitalService";
import type { Appointment, AppointmentStatus } from "../types";
import Button from "../../../shared/components/Button";
import AppointmentTable from "../components/AppointmentTable";
import CreateAppointmentModal from "../components/CreateAppointmentModal";
import Modal from "../../../shared/components/Modal";
import { Plus, Search, Filter, Calendar, Clock, User, Building2, X } from "lucide-react";

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "BOOKED" | "COMPLETED" | "CANCELLED">("ALL");
  const [viewAppointment, setViewAppointment] = useState<Appointment | null>(null);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await getAppointments();

      // Normalize backend payloads
      const normalized: Appointment[] = (Array.isArray(data) ? data : []).map((it: any) => {
        const appointmentTime = it.appointmentTime || it.dateTime || it.appointment_time;
        return {
          id: it.id,
          appointmentTime,
          doctorId: it.doctorId || it.doctor?.id,
          doctorName: it.doctorName || it.doctor?.name,
          patientId: it.patientId || it.patient?.id,
          patientName: it.patientName || it.patient?.patientName || it.patient?.name,
          hospitalId: it.hospitalId || it.hospital?.id,
          hospitalName: it.hospitalName || it.hospital?.name,
          status: (it.status as AppointmentStatus) || "BOOKED",
        };
      });

      setAppointments(normalized);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      const matchesSearch =
        a.doctorName?.toLowerCase().includes(search.toLowerCase()) ||
        a.patientName?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "ALL" || a.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [appointments, search, statusFilter]);

  const handleCancel = async (id: number) => {
    const prev = appointments;
    setAppointments((list) =>
      list.map((a) => (a.id === id ? { ...a, status: "CANCELLED" } : a))
    );

    try {
      await cancelAppointment(id);
    } catch {
      setAppointments(prev);
      alert("Failed to cancel appointment");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Appointments</h1>
          <p className="text-dark-400 text-sm mt-1">Manage hospital appointments</p>
        </div>

        <Button onClick={() => setOpenModal(true)} icon={Plus}>
          Book Appointment
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
          <input
            placeholder="Search by doctor or patient..."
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
            onChange={(e) => setStatusFilter(e.target.value as any)}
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
            <option value="BOOKED" className="bg-dark-800">Booked</option>
            <option value="COMPLETED" className="bg-dark-800">Completed</option>
            <option value="CANCELLED" className="bg-dark-800">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-dark-400">
        Showing <span className="text-white font-medium">{filtered.length}</span> of{" "}
        <span className="text-white font-medium">{appointments.length}</span> appointments
      </div>

      {/* Table */}
      <AppointmentTable
        appointments={filtered}
        loading={loading}
        onCancel={handleCancel}
        onView={(a: Appointment) => setViewAppointment(a)}
      />

      {/* Create Appointment Modal */}
      <CreateAppointmentModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={fetchAppointments}
      />

      {/* View Appointment Modal */}
      {viewAppointment && (
        <Modal
          isOpen={true}
          onClose={() => setViewAppointment(null)}
          title="Appointment Details"
          description={`ID: #${viewAppointment.id}`}
          size="md"
        >
          <div className="space-y-6">
            {/* Doctor Info */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-700/30">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg">
                {viewAppointment.doctorName?.charAt(0)?.toUpperCase() || "D"}
              </div>
              <div>
                <p className="font-semibold text-white text-lg">
                  Dr. {viewAppointment.doctorName}
                </p>
                <p className="text-dark-400 text-sm flex items-center gap-1">
                  <Building2 size={12} />
                  {viewAppointment.hospitalName || "Hospital"}
                </p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-dark-700/30">
                <p className="text-xs text-dark-400 mb-1 flex items-center gap-1">
                  <User size={12} />
                  Patient
                </p>
                <p className="text-white font-medium">{viewAppointment.patientName}</p>
                <p className="text-xs text-dark-500 mt-0.5">ID: {viewAppointment.patientId}</p>
              </div>

              <div className="p-4 rounded-xl bg-dark-700/30">
                <p className="text-xs text-dark-400 mb-1 flex items-center gap-1">
                  <Calendar size={12} />
                  Date
                </p>
                <p className="text-white font-medium">
                  {new Date(viewAppointment.appointmentTime).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-dark-700/30">
                <p className="text-xs text-dark-400 mb-1 flex items-center gap-1">
                  <Clock size={12} />
                  Time
                </p>
                <p className="text-white font-medium">
                  {new Date(viewAppointment.appointmentTime).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-dark-700/30">
                <p className="text-xs text-dark-400 mb-1">Status</p>
                <span
                  className={`
                    inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border
                    ${
                      viewAppointment.status === "BOOKED"
                        ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                        : viewAppointment.status === "COMPLETED"
                        ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                        : "bg-red-500/20 text-red-400 border-red-500/30"
                    }
                  `}
                >
                  {viewAppointment.status}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-dark-700/50">
              <Button
                variant="secondary"
                onClick={() => setViewAppointment(null)}
                className="flex-1"
              >
                Close
              </Button>
              {viewAppointment.status === "BOOKED" && (
                <Button
                  variant="danger"
                  onClick={async () => {
                    if (confirm("Cancel this appointment?")) {
                      await handleCancel(viewAppointment.id);
                      setViewAppointment(null);
                    }
                  }}
                  icon={X}
                  className="flex-1"
                >
                  Cancel Appointment
                </Button>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AppointmentsPage;
