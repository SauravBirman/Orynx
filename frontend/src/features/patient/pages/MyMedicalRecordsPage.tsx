import { useEffect, useState } from "react";
import {
  FileText,
  Search,
  Filter,
  Calendar,
  User,
  Download,
  Eye,
  FileX,
  Loader2,
  ChevronDown,
  X,
  Clipboard,
} from "lucide-react";
import type { PatientMedicalRecord } from "../types";
import { getMyMedicalRecords, getMedicalRecordDetails } from "../services/patientService";

const MyMedicalRecordsPage = () => {
  const [records, setRecords] = useState<PatientMedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecord, setSelectedRecord] = useState<PatientMedicalRecord | null>(null);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [showSortMenu, setShowSortMenu] = useState(false);

  const fetchRecords = async () => {
    try {
      const data = await getMyMedicalRecords();
      setRecords(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleViewDetails = async (record: PatientMedicalRecord) => {
    try {
      const details = await getMedicalRecordDetails(record.id);
      setSelectedRecord(details);
    } catch (err) {
      console.error(err);
      setSelectedRecord(record);
    }
  };

  const filteredRecords = records
    .filter(
      (record) =>
        record.diagnosis.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.notes?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-accent-600 to-purple-600 flex items-center justify-center animate-pulse">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
          </div>
          <p className="text-dark-400">Loading medical records...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Medical Records</h1>
          <p className="text-dark-400 mt-1">
            View your health history and medical documents
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-dark-800/50 border border-dark-700/50 rounded-xl">
          <Clipboard className="w-4 h-4 text-accent-400" />
          <span className="text-sm text-dark-300">Total Records:</span>
          <span className="text-lg font-bold text-white">{records.length}</span>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
          <input
            type="text"
            placeholder="Search by diagnosis, doctor, or notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>

        {/* Sort Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowSortMenu(!showSortMenu)}
            className="flex items-center gap-2 px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-dark-300 hover:border-dark-600/50 transition-all"
          >
            <Filter className="w-4 h-4" />
            <span>{sortOrder === "newest" ? "Newest First" : "Oldest First"}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showSortMenu ? "rotate-180" : ""}`} />
          </button>

          {showSortMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowSortMenu(false)} />
              <div className="absolute right-0 mt-2 w-48 bg-dark-800 border border-dark-700/50 rounded-xl shadow-xl z-20 overflow-hidden">
                <button
                  onClick={() => {
                    setSortOrder("newest");
                    setShowSortMenu(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm hover:bg-dark-700/50 transition-colors ${
                    sortOrder === "newest" ? "bg-dark-700/50 text-white" : "text-dark-300"
                  }`}
                >
                  Newest First
                </button>
                <button
                  onClick={() => {
                    setSortOrder("oldest");
                    setShowSortMenu(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm hover:bg-dark-700/50 transition-colors ${
                    sortOrder === "oldest" ? "bg-dark-700/50 text-white" : "text-dark-300"
                  }`}
                >
                  Oldest First
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Records List */}
      {filteredRecords.length === 0 ? (
        <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-12 text-center">
          <div className="w-16 h-16 bg-dark-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileX className="w-8 h-8 text-dark-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">No records found</h3>
          <p className="text-dark-400 text-sm">
            {searchQuery
              ? "Try adjusting your search terms"
              : "Your medical records will appear here after your appointments"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredRecords.map((record, index) => {
            const color = getRecordColor(index);
            return (
              <div
                key={record.id}
                className="group bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-5 hover:border-dark-600/50 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-xl ${color.bg} flex items-center justify-center border ${color.border}`}
                  >
                    <FileText className={`w-6 h-6 ${color.text}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white mb-1 line-clamp-1">
                      {record.diagnosis}
                    </h3>
                    {record.notes && (
                      <p className="text-sm text-dark-400 line-clamp-2 mb-3">
                        {record.notes}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-dark-400">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" />
                        <span>Dr. {record.doctorName}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{formatDate(record.createdAt)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleViewDetails(record)}
                      className="p-2 hover:bg-dark-700/50 rounded-lg transition-colors"
                      title="View details"
                    >
                      <Eye className="w-4 h-4 text-dark-400 hover:text-primary-400" />
                    </button>
                    <button
                      className="p-2 hover:bg-dark-700/50 rounded-lg transition-colors"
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

      {/* Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm"
            onClick={() => setSelectedRecord(null)}
          />
          <div className="relative w-full max-w-lg bg-dark-800 border border-dark-700/50 rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-dark-700/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-accent-400" />
                </div>
                <h2 className="text-xl font-semibold text-white">Record Details</h2>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-2 hover:bg-dark-700/50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-dark-400" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs font-medium text-dark-400 uppercase tracking-wider">
                  Diagnosis
                </label>
                <p className="mt-1 text-white font-medium">{selectedRecord.diagnosis}</p>
              </div>
              {selectedRecord.notes && (
                <div>
                  <label className="text-xs font-medium text-dark-400 uppercase tracking-wider">
                    Notes
                  </label>
                  <p className="mt-1 text-dark-300">{selectedRecord.notes}</p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-dark-400 uppercase tracking-wider">
                    Doctor
                  </label>
                  <p className="mt-1 text-white">Dr. {selectedRecord.doctorName}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-dark-400 uppercase tracking-wider">
                    Date
                  </label>
                  <p className="mt-1 text-white">{formatDate(selectedRecord.createdAt)}</p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 p-6 border-t border-dark-700/50">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 bg-dark-700/50 hover:bg-dark-700 text-white rounded-xl text-sm font-medium transition-colors"
              >
                Close
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyMedicalRecordsPage;
