import { useEffect, useState } from "react"
import { getPatients } from "../services/hospitalService"
import type { Patient } from "../types"

const PatientsPage = () => {

  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      const data = await getPatients()

      console.log("Patients response:", data)

      setPatients(Array.isArray(data) ? data : [])

    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const filtered = patients.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.email?.toLowerCase().includes(search.toLowerCase()) ||
    p.healthId?.toLowerCase().includes(search.toLowerCase())
  )

  if (loading)
    return <div className="p-6">Loading patients...</div>

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">
          Patients ({patients.length})
        </h1>

        <input
          placeholder="Search patients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-gray-800 border border-borderColor px-4 py-2 rounded w-64"
        />
      </div>

      {/* Table */}
      <div className="bg-gray-900 border border-borderColor rounded overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-800 text-gray-400">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Health ID</th>
              <th>Gender</th>
            </tr>
          </thead>

          <tbody>

            {filtered.map(p => (

              <tr key={p.id}
                className="border-t border-borderColor hover:bg-gray-800">

                <td className="p-4 font-medium">
                  {p.name}
                </td>

                <td>{p.email}</td>

                <td>{p.mobile}</td>

                <td className="text-blue-400">
                  {p.healthId}
                </td>

                <td>
                  <span className="bg-gray-700 px-2 py-1 rounded text-sm">
                    {p.gender}
                  </span>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="text-center text-gray-400 py-10">
          No patients found
        </div>
      )}

    </div>
  )
}

export default PatientsPage
