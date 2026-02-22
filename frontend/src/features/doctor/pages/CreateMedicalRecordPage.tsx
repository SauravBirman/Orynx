import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  FileText,
  Save,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Pill,
  ClipboardList,
} from "lucide-react";
import type { Prescription, CreateMedicalRecordPayload, DoctorAppointment } from "../types";
import { createMedicalRecord, getDoctorAppointments } from "../services/doctorService";

const CreateMedicalRecordPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const appointmentIdParam = searchParams.get("appointmentId");

  const [appointments, setAppointments] = useState<DoctorAppointment[]>([]);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<number | null>(
    appointmentIdParam ? parseInt(appointmentIdParam) : null
  );
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const data = await getDoctorAppointments();
        const completedOrBooked = (Array.isArray(data) ? data : []).filter(
          (a) => a.status === "BOOKED" || a.status === "COMPLETED"
        );
        setAppointments(completedOrBooked);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  const addPrescription = () => {
    setPrescriptions([
      ...prescriptions,
      { medication: "", dosage: "", frequency: "", duration: "", instructions: "" },
    ]);
  };

  const updatePrescription = (index: number, field: keyof Prescription, value: string) => {
    const updated = [...prescriptions];
    updated[index] = { ...updated[index], [field]: value };
    setPrescriptions(updated);
  };

  const removePrescription = (index: number) => {
    setPrescriptions(prescriptions.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedAppointmentId) {
      setError("Please select an appointment");
      return;
    }

    if (!diagnosis.trim()) {
      setError("Please enter a diagnosis");
      return;
    }

    setSubmitting(true);
    setError("");

    const payload: CreateMedicalRecordPayload = {
      appointmentId: selectedAppointmentId,
      diagnosis: diagnosis.trim(),
      notes: notes.trim() || undefined,
      prescriptions: prescriptions.filter((p) => p.medication.trim()) || undefined,
    };

    try {
      await createMedicalRecord(payload);
      setSuccess(true);
      setTimeout(() => navigate("/doctor/appointments"), 2000);
    } catch (err) {
      console.error(err);
      setError("Failed to create medical record. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const selectedAppointment = appointments.find((a) => a.id === selectedAppointmentId);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-accent-600 to-purple-600 flex items-center justify-center animate-pulse">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
          </div>
          <p className="text-dark-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-white">Record Created!</h2>
          <p className="text-dark-400">Redirecting to appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Create Medical Record</h1>
        <p className="text-dark-400 mt-1">Document patient diagnosis and prescriptions</p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-danger/10 border border-danger/30 rounded-xl text-danger">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Select Appointment */}
        <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-primary-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Select Appointment</h2>
              <p className="text-sm text-dark-400">Choose the appointment for this record</p>
            </div>
          </div>

          <select
            value={selectedAppointmentId || ""}
            onChange={(e) => setSelectedAppointmentId(e.target.value ? parseInt(e.target.value) : null)}
            className="w-full px-4 py-3 bg-dark-700/50 border border-dark-600/50 rounded-xl text-white focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all appearance-none cursor-pointer"
          >
            <option value="">Select an appointment...</option>
            {appointments.map((apt) => (
              <option key={apt.id} value={apt.id}>
                {apt.patientName} - {new Date(apt.appointmentTime).toLocaleDateString()}
              </option>
            ))}
          </select>

          {selectedAppointment && (
            <div className="mt-4 p-4 bg-dark-700/30 rounded-xl border border-dark-700/50">
              <p className="text-sm text-dark-400">Patient</p>
              <p className="font-medium text-white">{selectedAppointment.patientName}</p>
              <p className="text-sm text-dark-400 mt-1">{selectedAppointment.patientEmail}</p>
            </div>
          )}
        </div>

        {/* Diagnosis */}
        <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-accent-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Diagnosis</h2>
              <p className="text-sm text-dark-400">Enter the patient's diagnosis</p>
            </div>
          </div>

          <input
            type="text"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            placeholder="Enter diagnosis..."
            className="w-full px-4 py-3 bg-dark-700/50 border border-dark-600/50 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
            required
          />

          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Additional notes (optional)..."
            rows={4}
            className="w-full mt-4 px-4 py-3 bg-dark-700/50 border border-dark-600/50 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
          />
        </div>

        {/* Prescriptions */}
        <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-healthcare-coral/20 flex items-center justify-center">
                <Pill className="w-5 h-5 text-healthcare-coral" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Prescriptions</h2>
                <p className="text-sm text-dark-400">Add medications if needed</p>
              </div>
            </div>
            <button
              type="button"
              onClick={addPrescription}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Medication
            </button>
          </div>

          {prescriptions.length === 0 ? (
            <div className="text-center py-8">
              <Pill className="w-12 h-12 text-dark-600 mx-auto mb-3" />
              <p className="text-dark-400 text-sm">No prescriptions added yet</p>
              <p className="text-dark-500 text-xs">Click "Add Medication" to add one</p>
            </div>
          ) : (
            <div className="space-y-4">
              {prescriptions.map((prescription, index) => (
                <div
                  key={index}
                  className="p-4 bg-dark-700/30 rounded-xl border border-dark-700/50 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-dark-300">
                      Medication #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removePrescription(index)}
                      className="p-2 hover:bg-danger/20 rounded-lg text-danger transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={prescription.medication}
                      onChange={(e) => updatePrescription(index, "medication", e.target.value)}
                      placeholder="Medication name"
                      className="px-4 py-2.5 bg-dark-800/50 border border-dark-600/50 rounded-lg text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 transition-all text-sm"
                    />
                    <input
                      type="text"
                      value={prescription.dosage}
                      onChange={(e) => updatePrescription(index, "dosage", e.target.value)}
                      placeholder="Dosage (e.g., 500mg)"
                      className="px-4 py-2.5 bg-dark-800/50 border border-dark-600/50 rounded-lg text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 transition-all text-sm"
                    />
                    <input
                      type="text"
                      value={prescription.frequency}
                      onChange={(e) => updatePrescription(index, "frequency", e.target.value)}
                      placeholder="Frequency (e.g., Twice daily)"
                      className="px-4 py-2.5 bg-dark-800/50 border border-dark-600/50 rounded-lg text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 transition-all text-sm"
                    />
                    <input
                      type="text"
                      value={prescription.duration}
                      onChange={(e) => updatePrescription(index, "duration", e.target.value)}
                      placeholder="Duration (e.g., 7 days)"
                      className="px-4 py-2.5 bg-dark-800/50 border border-dark-600/50 rounded-lg text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 transition-all text-sm"
                    />
                  </div>

                  <input
                    type="text"
                    value={prescription.instructions || ""}
                    onChange={(e) => updatePrescription(index, "instructions", e.target.value)}
                    placeholder="Special instructions (optional)"
                    className="w-full px-4 py-2.5 bg-dark-800/50 border border-dark-600/50 rounded-lg text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 transition-all text-sm"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate("/doctor/appointments")}
            className="px-6 py-3 bg-dark-700/50 hover:bg-dark-700 text-white rounded-xl font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting || !selectedAppointmentId || !diagnosis.trim()}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-500/25"
          >
            {submitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            Save Record
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateMedicalRecordPage;
