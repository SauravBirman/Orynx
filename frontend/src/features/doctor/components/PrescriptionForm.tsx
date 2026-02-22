import { Plus, Trash2, Pill } from "lucide-react";
import type { Prescription } from "../types";

type Props = {
  prescriptions: Prescription[];
  onChange: (prescriptions: Prescription[]) => void;
};

const PrescriptionForm = ({ prescriptions, onChange }: Props) => {
  const addPrescription = () => {
    onChange([
      ...prescriptions,
      { medication: "", dosage: "", frequency: "", duration: "", instructions: "" },
    ]);
  };

  const updatePrescription = (index: number, field: keyof Prescription, value: string) => {
    const updated = [...prescriptions];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removePrescription = (index: number) => {
    onChange(prescriptions.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-healthcare-coral/20 flex items-center justify-center">
            <Pill className="w-5 h-5 text-healthcare-coral" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Prescriptions</h3>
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
        <div className="text-center py-8 bg-dark-700/20 rounded-xl border border-dark-700/30 border-dashed">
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
                <div>
                  <label className="block text-xs font-medium text-dark-400 mb-1.5">
                    Medication Name *
                  </label>
                  <input
                    type="text"
                    value={prescription.medication}
                    onChange={(e) => updatePrescription(index, "medication", e.target.value)}
                    placeholder="e.g., Amoxicillin"
                    className="w-full px-4 py-2.5 bg-dark-800/50 border border-dark-600/50 rounded-lg text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-dark-400 mb-1.5">
                    Dosage *
                  </label>
                  <input
                    type="text"
                    value={prescription.dosage}
                    onChange={(e) => updatePrescription(index, "dosage", e.target.value)}
                    placeholder="e.g., 500mg"
                    className="w-full px-4 py-2.5 bg-dark-800/50 border border-dark-600/50 rounded-lg text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-dark-400 mb-1.5">
                    Frequency *
                  </label>
                  <input
                    type="text"
                    value={prescription.frequency}
                    onChange={(e) => updatePrescription(index, "frequency", e.target.value)}
                    placeholder="e.g., Twice daily"
                    className="w-full px-4 py-2.5 bg-dark-800/50 border border-dark-600/50 rounded-lg text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-dark-400 mb-1.5">
                    Duration *
                  </label>
                  <input
                    type="text"
                    value={prescription.duration}
                    onChange={(e) => updatePrescription(index, "duration", e.target.value)}
                    placeholder="e.g., 7 days"
                    className="w-full px-4 py-2.5 bg-dark-800/50 border border-dark-600/50 rounded-lg text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-dark-400 mb-1.5">
                  Special Instructions
                </label>
                <input
                  type="text"
                  value={prescription.instructions || ""}
                  onChange={(e) => updatePrescription(index, "instructions", e.target.value)}
                  placeholder="e.g., Take with food"
                  className="w-full px-4 py-2.5 bg-dark-800/50 border border-dark-600/50 rounded-lg text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 transition-all text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PrescriptionForm;
