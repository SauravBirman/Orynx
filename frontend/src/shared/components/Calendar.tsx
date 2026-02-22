import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PatientAppointment } from "../../features/patient/types";

type Props = {
  appointments: PatientAppointment[];
  onSelectDate?: (date: Date | null) => void;
};

const Calendar = ({ appointments, onSelectDate }: Props) => {
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

  const apptDateStrings = useMemo(() => {
    const map = new Map<string, PatientAppointment[]>();
    appointments.forEach((a) => {
      if (!a.appointmentTime) return;
      const d = new Date(a.appointmentTime);
      if (isNaN(d.getTime())) return;
      const key = new Date(d.getFullYear(), d.getMonth(), d.getDate()).toDateString();
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(a);
    });
    return map;
  }, [appointments]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
    return { daysInMonth, startingDay };
  };

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const handleSelect = (day: number) => {
    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedDate(d);
    onSelectDate && onSelectDate(d);
  };

  const { daysInMonth, startingDay } = getDaysInMonth(currentMonth);

  return (
    <div className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <button onClick={prevMonth} className="p-1 hover:bg-dark-700 rounded">
          <ChevronLeft className="w-4 h-4 text-dark-400" />
        </button>
        <div className="text-sm font-medium text-white">
          {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </div>
        <button onClick={nextMonth} className="p-1 hover:bg-dark-700 rounded">
          <ChevronRight className="w-4 h-4 text-dark-400" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {['Mo','Tu','We','Th','Fr','Sa','Su'].map(d => (
          <div key={d} className="text-xs text-dark-500 py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {Array.from({ length: startingDay }).map((_, i) => (
          <div key={`empty-${i}`} className="py-2" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const day = idx + 1;
          const dateObj = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
          const key = dateObj.toDateString();
          const hasAppts = apptDateStrings.has(key);
          const isSelected = selectedDate && selectedDate.toDateString() === key;

          return (
            <button
              key={day}
              onClick={() => handleSelect(day)}
              className={`py-2 rounded transition-colors text-sm ${isSelected ? 'bg-primary-500 text-white font-medium' : hasAppts ? 'bg-primary-500/20 text-primary-400' : 'text-dark-300 hover:bg-dark-700'}`}
            >
              <div className="flex flex-col items-center">
                <span>{day}</span>
                {hasAppts && <span className="mt-1 w-1.5 h-1.5 bg-emerald-400 rounded-full" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected date appointments list */}
      <div className="mt-4">
        {selectedDate ? (
          <div>
            <h4 className="text-sm text-white font-medium mb-2">Appointments on {selectedDate.toLocaleDateString()}</h4>
            <div className="space-y-2">
              {(apptDateStrings.get(selectedDate.toDateString()) || []).map((a) => (
                <div key={a.id} className="bg-dark-700/30 rounded-lg p-3 text-white text-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Dr. {a.doctorName}</div>
                      <div className="text-dark-400 text-xs">{a.hospitalName}</div>
                    </div>
                    <div className="text-xs text-dark-300">{a.appointmentTime ? new Date(a.appointmentTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'TBD'}</div>
                  </div>
                </div>
              ))}
              {(apptDateStrings.get(selectedDate.toDateString()) || []).length === 0 && (
                <div className="text-sm text-dark-400">No appointments</div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-sm text-dark-400">Select a date to view appointments</div>
        )}
      </div>
    </div>
  );
};

export default Calendar;
