package com.medical.system.service;

import com.medical.system.Enum.Role;
import com.medical.system.Enum.Status;
import com.medical.system.entity.*;
import com.medical.system.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

import java.util.List;

@Service
public class DoctorService {

    @Autowired
    private UserAuthRepository userAuthRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private AccessPermissionRepository accessPermissionRepository;

    @Autowired
    private MedicalRecordRepository medicalRecordRepository;

    @Autowired
    private PrescriptionRepository prescriptionRepository;

    private Doctor getLoggedInDoctor(String email) {

        UserAuth auth = userAuthRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (auth.getRole() != Role.DOCTOR) {
            throw new RuntimeException("Access denied");
        }

        return doctorRepository.findByUserAuth(auth)
                .orElseThrow(() -> new RuntimeException("Doctor profile not found"));
    }

    public List<Appointment> getAppointmentList(String loggedEmail){
        Doctor doctor = getLoggedInDoctor(loggedEmail);

        return appointmentRepository.findByDoctorId(doctor.getId());
    }

    public MedicalRecord createMedicalRecord(String loggedEmail, Long appointmentId, String notes, String diagnosis){
        Doctor doctor = getLoggedInDoctor(loggedEmail);

        Appointment appointment = appointmentRepository.findByIdAndDoctorId(appointmentId, doctor.getId())
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        if(!appointment.getDoctor().getId().equals(doctor.getId())){
            throw new RuntimeException("Not your appointment");
        }

        Patient patient = appointment.getPatient();
        Hospital hospital = appointment.getHospital();

        accessPermissionRepository
                .findByPatientIdAndHospitalIdAndRevokedAtIsNull(
                        patient.getId(),
                        hospital.getId())
                .orElseThrow(() -> new RuntimeException("Patient consent missing"));


        MedicalRecord medicalRecord = new MedicalRecord();
        medicalRecord.setPatient(appointment.getPatient());
        medicalRecord.setDoctor(doctor);
        medicalRecord.setNotes(notes);
        medicalRecord.setDiagnosis(diagnosis);
        medicalRecord.setHospital(doctor.getHospital());
        medicalRecord.setCreatedAt(LocalDateTime.now());

        medicalRecordRepository.save(medicalRecord);

        appointment.setStatus(Status.COMPLETED);
        appointmentRepository.save(appointment);

        return medicalRecord;
    }

    public void addPrescription(String loggedEmail, Long medicalRecordId, String medicine, String dosage, String duration){
        Doctor doctor = getLoggedInDoctor(loggedEmail);

        MedicalRecord medicalRecord = medicalRecordRepository.findById(medicalRecordId)
                .orElseThrow(() -> new RuntimeException("Not a valid record"));

        if (!medicalRecord.getDoctor().getId().equals(doctor.getId())) {
            throw new RuntimeException("Not your medical record");
        }

        Prescription prescription = new Prescription();
        prescription.setDosage(dosage);
        prescription.setDuration(duration);
        prescription.setMedicineName(medicine);
        prescription.setMedicalRecord(medicalRecord);

        prescriptionRepository.save(prescription);
    }


}
