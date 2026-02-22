import { useState } from "react";
import Button from "../../../shared/components/Button";
import Input from "../../../shared/components/Input";
import Modal, { ModalFooter } from "../../../shared/components/Modal";
import { createDoctor } from "../services/hospitalService";
import { User, Mail, Lock, Stethoscope, UserPlus } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

const CreateDoctorModal = ({ open, onClose, onSuccess }: Props) => {
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      await createDoctor(form);
      onSuccess();
      onClose();
      // Reset form
      setForm({ name: "", specialization: "", email: "", password: "" });
    } catch (err: any) {
      setError(err?.response?.data || "Failed to create doctor");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [field]: e.target.value });
  };

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title="Add New Doctor"
      description="Register a new doctor to your hospital"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          value={form.name}
          onChange={handleChange("name")}
          placeholder="Dr. John Smith"
          icon={User}
          required
        />

        <Input
          label="Specialization"
          value={form.specialization}
          onChange={handleChange("specialization")}
          placeholder="e.g., Cardiologist, Neurologist"
          icon={Stethoscope}
          required
        />

        <Input
          label="Email Address"
          type="email"
          value={form.email}
          onChange={handleChange("email")}
          placeholder="doctor@hospital.com"
          icon={Mail}
          required
        />

        <Input
          label="Password"
          type="password"
          value={form.password}
          onChange={handleChange("password")}
          placeholder="Create a secure password"
          icon={Lock}
          required
        />

        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <ModalFooter>
          <Button variant="secondary" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button type="submit" loading={loading} icon={UserPlus}>
            Add Doctor
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
};

export default CreateDoctorModal;
