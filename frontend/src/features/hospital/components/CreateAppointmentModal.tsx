import { useEffect, useState } from "react";
import Modal, { ModalFooter } from "../../../shared/components/Modal";
import Button from "../../../shared/components/Button";
import Input from "../../../shared/components/Input";
import { createAppointment, getDoctors } from "../services/hospitalService";
import type { Doctor } from "../types";
import { Calendar, User, CreditCard, Clock } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

const CreateAppointmentModal = ({ open, onClose, onSuccess }: Props) => {
  const [doctorId, setDoctorId] = useState("");
  const [healthId, setHealthId] = useState("");
  const [time, setTime] = useState("");
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!doctorId) return setError("Please select a doctor");
    if (!healthId) return setError("Please enter patient health ID");
    if (!time) return setError("Please choose date & time");

    setSubmitting(true);
    try {
      await createAppointment({
        doctorId: Number(doctorId),
        healthId,
        appointmentTime: time,
      });

      onSuccess();
      onClose();
      // Reset form
      setDoctorId("");
      setHealthId("");
      setTime("");
    } catch (e: any) {
      console.error("Failed to create appointment", e);
      setError(e?.response?.data || e?.message || "Failed to create appointment");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoadingDoctors(true);
      try {
        const data = await getDoctors();
        if (mounted) setDoctors(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Failed to load doctors", e);
      } finally {
        setLoadingDoctors(false);
      }
    };

    if (open) load();

    return () => {
      mounted = false;
    };
  }, [open]);

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title="Book Appointment"
      description="Schedule a new appointment for a patient"
      size="md"
    >
      <form onSubmit={handleCreate} className="space-y-5">
        {/* Doctor Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
            <User size={14} />
            Select Doctor
          </label>
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="
              w-full bg-dark-800/50 border border-dark-700 rounded-xl
              px-4 py-3 text-white
              focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20
              transition-all duration-200
              appearance-none cursor-pointer
            "
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 12px center",
              backgroundSize: "16px",
            }}
          >
            <option value="" className="bg-dark-800">
              {loadingDoctors ? "Loading doctors..." : "Select a doctor"}
            </option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id} className="bg-dark-800">
                Dr. {d.name} — {d.specialization}
              </option>
            ))}
          </select>
        </div>

        {/* Patient Health ID */}
        <Input
          label="Patient Health ID"
          value={healthId}
          onChange={(e) => setHealthId(e.target.value)}
          placeholder="e.g., H-12345"
          icon={CreditCard}
          required
        />

        {/* Date & Time */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
            <Clock size={14} />
            Appointment Date & Time
          </label>
          <input
            type="datetime-local"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="
              w-full bg-dark-800/50 border border-dark-700 rounded-xl
              px-4 py-3 text-white
              focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20
              transition-all duration-200
            "
            required
          />
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        <ModalFooter>
          <Button variant="secondary" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button type="submit" loading={submitting} icon={Calendar}>
            Book Appointment
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
};

export default CreateAppointmentModal;
