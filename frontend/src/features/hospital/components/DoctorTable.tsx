import type { Doctor } from "../types";
import { useState } from "react";
import { MoreVertical, Power, Trash2, Mail, Stethoscope } from "lucide-react";

type Props = {
  doctors: Doctor[];
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
};

const DoctorTable = ({ doctors, onDelete, onToggle }: Props) => {
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  if (doctors.length === 0) {
    return (
      <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-12 text-center">
        <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Stethoscope className="w-8 h-8 text-dark-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">No doctors found</h3>
        <p className="text-dark-400 text-sm">Add your first doctor to get started</p>
      </div>
    );
  }

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-700/50">
              <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Doctor</th>
              <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Specialization</th>
              <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Contact</th>
              <th className="text-left p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Status</th>
              <th className="text-right p-4 text-xs font-medium text-dark-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700/30">
            {doctors.map((doctor) => (
              <tr 
                key={doctor.id} 
                className="hover:bg-dark-700/30 transition-colors duration-200"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-semibold text-sm">
                      {doctor.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-white">{doctor.name}</p>
                      <p className="text-xs text-dark-400">ID: #{doctor.id}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-primary-400" />
                    <span className="text-dark-200">{doctor.specialization || "General"}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2 text-dark-300">
                    <Mail className="w-4 h-4 text-dark-400" />
                    <span className="text-sm">{doctor.email}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      doctor.isActive
                        ? "bg-success/20 text-success border border-success/30"
                        : "bg-dark-600/50 text-dark-400 border border-dark-600"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${doctor.isActive ? "bg-success" : "bg-dark-500"}`} />
                    {doctor.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="relative inline-block">
                    <button
                      onClick={() => setOpenMenu(openMenu === doctor.id ? null : doctor.id)}
                      className="p-2 hover:bg-dark-700/50 rounded-lg transition-colors duration-200"
                    >
                      <MoreVertical className="w-4 h-4 text-dark-400" />
                    </button>
                    
                    {openMenu === doctor.id && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setOpenMenu(null)}
                        />
                        <div className="absolute right-0 mt-1 w-48 bg-dark-800 border border-dark-700/50 rounded-xl shadow-xl z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                          <button
                            onClick={() => {
                              onToggle(doctor.id);
                              setOpenMenu(null);
                            }}
                            className="w-full px-4 py-2.5 text-left text-sm flex items-center gap-3 hover:bg-dark-700/50 transition-colors duration-200"
                          >
                            <Power className={`w-4 h-4 ${doctor.isActive ? "text-warning" : "text-success"}`} />
                            <span className="text-dark-200">
                              {doctor.isActive ? "Deactivate" : "Activate"}
                            </span>
                          </button>
                          <button
                            onClick={() => {
                              onDelete(doctor.id);
                              setOpenMenu(null);
                            }}
                            className="w-full px-4 py-2.5 text-left text-sm flex items-center gap-3 hover:bg-dark-700/50 transition-colors duration-200 text-danger"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>Delete Doctor</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DoctorTable;
