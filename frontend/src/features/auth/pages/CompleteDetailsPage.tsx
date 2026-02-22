import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../shared/hooks/useAuth";
import Input from "../../../shared/components/Input";
import Button from "../../../shared/components/Button";

const CompleteDetailsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // determine role from query param or auth user
  const params = new URLSearchParams(window.location.search);
  const queryRole = params.get("role") || user?.role;

  // Patient fields
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [healthId, setHealthId] = useState("");
  const [gender, setGender] = useState("");

  // Hospital Admin fields
  const [hospitalName, setHospitalName] = useState("");
  const [hospitalPhone, setHospitalPhone] = useState("");
  const [hospitalAddress, setHospitalAddress] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // NOTE: API endpoints for updating profiles are not implemented in this
    // client scaffolding. For now we just navigate to the proper dashboard
    // after the user completes the form. You can replace the stub with a
    // call to e.g. PATCH /patient/profile or POST /hospital/profile later.

    if (queryRole === "PATIENT") {
      // TODO: call API to save patient profile
      navigate("/patient/dashboard", { replace: true });
      return;
    }

    if (queryRole === "HOSPITAL_ADMIN") {
      // TODO: call API to save hospital/admin profile
      navigate("/hospital/dashboard", { replace: true });
      return;
    }

    // default fallback
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-950 p-6">
      <div className="w-full max-w-2xl bg-dark-800/50 backdrop-blur-xl rounded-3xl p-8 border border-dark-700/50 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">Complete your details</h2>
        <p className="text-dark-400 mb-6">We need a few more details to finish setting up your account.</p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          {queryRole === "PATIENT" ? (
            <>
              <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
              <Input label="Mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} required />
              <Input label="Health ID" value={healthId} onChange={(e) => setHealthId(e.target.value)} />
              <Input label="Gender" value={gender} onChange={(e) => setGender(e.target.value)} />
            </>
          ) : null}

          {queryRole === "HOSPITAL_ADMIN" ? (
            <>
              <Input label="Hospital name" value={hospitalName} onChange={(e) => setHospitalName(e.target.value)} required />
              <Input label="Phone" value={hospitalPhone} onChange={(e) => setHospitalPhone(e.target.value)} />
              <Input label="Address" value={hospitalAddress} onChange={(e) => setHospitalAddress(e.target.value)} />
            </>
          ) : null}

          {(!queryRole || (queryRole !== "PATIENT" && queryRole !== "HOSPITAL_ADMIN")) && (
            <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-300">No additional details required for your role.</div>
          )}

          <div className="pt-4">
            <Button type="submit" fullWidth>
              Save & Continue
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompleteDetailsPage;
