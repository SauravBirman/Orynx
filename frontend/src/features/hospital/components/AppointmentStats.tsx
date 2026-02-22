import type { Appointment } from "../types"

type Props = {
  appointments: Appointment[]
}

const AppointmentStats = ({ appointments }: Props) => {
  const total = appointments.length
  const booked = appointments.filter(a => a.status === "BOOKED").length
  const cancelled = appointments.filter(a => a.status === "CANCELLED").length

  return (
    <div className="grid grid-cols-3 gap-4">

      <Card title="Total Appointments" value={total} />
      <Card title="Active" value={booked} />
      <Card title="Cancelled" value={cancelled} />

    </div>
  )
}

const Card = ({ title, value }: any) => (
  <div className="bg-gray-900 border border-borderColor rounded p-4">
    <div className="text-gray-400 text-sm">{title}</div>
    <div className="text-2xl font-bold mt-2">{value}</div>
  </div>
)

export default AppointmentStats
