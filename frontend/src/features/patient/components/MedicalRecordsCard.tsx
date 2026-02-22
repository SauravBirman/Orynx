import {
  FileText,
  ChevronRight,
  User,
  Calendar,
  FileX,
  Download,
  Eye,
} from "lucide-react";
import type { PatientMedicalRecord } from "../types";

type Props = {
  records: PatientMedicalRecord[];
};

const MedicalRecordsCard = ({ records }: Props) => {
  const recentRecords = records.slice(0, 5);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getRecordColor = (index: number) => {
    const colors = [
      { bg: "bg-primary-500/20", text: "text-primary-400", border: "border-primary-500/30" },
      { bg: "bg-accent-500/20", text: "text-accent-400", border: "border-accent-500/30" },
      { bg: "bg-healthcare-coral/20", text: "text-healthcare-coral", border: "border-healthcare-coral/30" },
      { bg: "bg-healthcare-cyan/20", text: "text-healthcare-cyan", border: "border-healthcare-cyan/30" },
      { bg: "bg-success/20", text: "text-success", border: "border-success/30" },
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-dark-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-accent-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Medical Records</h2>
              <p className="text-sm text-dark-400">{records.length} total records</p>
            </div>
          </div>
          <button className="flex items-center gap-1 text-sm text-primary-400 hover:text-primary-300 transition-colors">
            View all
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {recentRecords.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-dark-700/50 flex items-center justify-center mb-4">
              <FileX className="w-8 h-8 text-dark-500" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">No Medical Records</h3>
            <p className="text-sm text-dark-400 max-w-[250px]">
              Your medical records will appear here after your appointments.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentRecords.map((record, index) => {
              const color = getRecordColor(index);
              return (
                <div
                  key={record.id}
                  className="group relative p-4 rounded-xl bg-dark-700/30 border border-dark-700/50 hover:border-dark-600/50 hover:bg-dark-700/50 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-xl ${color.bg} flex items-center justify-center border ${color.border}`}
                    >
                      <FileText className={`w-5 h-5 ${color.text}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-white mb-1 line-clamp-1">
                        {record.diagnosis}
                      </h4>
                      {record.notes && (
                        <p className="text-sm text-dark-400 line-clamp-2 mb-2">
                          {record.notes}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-dark-400">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          <span>Dr. {record.doctorName}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(record.createdAt)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="p-2 hover:bg-dark-600/50 rounded-lg transition-colors"
                        title="View details"
                      >
                        <Eye className="w-4 h-4 text-dark-400 hover:text-primary-400" />
                      </button>
                      <button
                        className="p-2 hover:bg-dark-600/50 rounded-lg transition-colors"
                        title="Download"
                      >
                        <Download className="w-4 h-4 text-dark-400 hover:text-primary-400" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalRecordsCard;
