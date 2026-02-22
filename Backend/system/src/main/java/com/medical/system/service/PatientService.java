package com.medical.system.service;

import com.medical.system.Enum.Role;
import com.medical.system.dto.CreatePatientDTO;
import com.medical.system.entity.*;
import com.medical.system.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class PatientService {

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private UserAuthRepository userAuthRepository;

    @Autowired
    private MedicalRecordRepository medicalRecordRepository;

    @Autowired
    private AccessPermissionRepository accessPermissionRepository;

    @Autowired
    private HospitalRepository hospitalRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;


    private Patient getLoggedInPatient(String email) {

        UserAuth auth = userAuthRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (auth.getRole() != Role.PATIENT) {
            throw new RuntimeException("Access denied");
        }

        return patientRepository.findByUserAuth(auth)
                .orElseThrow(() -> new RuntimeException("Patient profile not found"));
    }

    public Patient getMyProfile(String loggedEmail){
        return getLoggedInPatient(loggedEmail);
    }


    public List<MedicalRecord> findAllRecordsByEmail(String loggedEmail){

        Patient patient = getLoggedInPatient(loggedEmail);

        return medicalRecordRepository.findByPatient_Id(patient.getId());
    }

    public void grantHospitalAccess(String loggedEmail, Long hospitalId){
        Hospital hospital = hospitalRepository.findById(hospitalId)
                .orElseThrow(() -> new RuntimeException("Hospital not found"));

        Patient patient = getLoggedInPatient(loggedEmail);

        if(accessPermissionRepository.findByPatientIdAndHospitalIdAndRevokedAtIsNull(patient.getId(), hospitalId).isPresent()){
            return;
        }

        AccessPermission accessPermission = new AccessPermission();
        accessPermission.setPatient(patient);
        accessPermission.setHospital(hospital);
        accessPermission.setGrantedAt(LocalDateTime.now());
        accessPermission.setRevokedAt(null);

        accessPermissionRepository.save(accessPermission);
    }

    public void rewokePermission(String loggedEmail, Long hospitalId){
        //Hospital hospital = hospitalRepository.getReferenceById(hospitalId);

        Patient patient = getLoggedInPatient(loggedEmail);

        AccessPermission accessPermission = accessPermissionRepository.findByPatientIdAndHospitalIdAndRevokedAtIsNull(patient.getId(), hospitalId)
                .orElseThrow(() -> new RuntimeException("No permission given"));

        accessPermission.setRevokedAt(LocalDateTime.now());
        accessPermissionRepository.save(accessPermission);
    }

    public List<AccessPermission> getActiveConsents(String loggedEmail){
        Patient patient = getLoggedInPatient(loggedEmail);

        return accessPermissionRepository.findByPatientIdAndRevokedAtIsNull(patient.getId());
    }

    public List<Appointment> getMyAppointment(String loggedEmail){
        Patient patient = getLoggedInPatient(loggedEmail);

        return appointmentRepository.findByPatientId(patient.getId());
    }

    public Patient createPatient(String loggedEmail, CreatePatientDTO dto){
        UserAuth user = userAuthRepository.findByEmail(loggedEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getRole() != Role.PATIENT) {
            throw new RuntimeException("Only patients can create profile");
        }

        if (patientRepository.existsByUserAuth(user)) {
            throw new RuntimeException("Patient profile already exists");
        }

        Patient patient = new Patient();
        patient.setUserAuth(user);
        patient.setPatientName(dto.getPatientName());
        patient.setPatientDob(dto.getPatientDob());
        patient.setPatientGender(dto.getPatientGender());
        patient.setPatientMobile(dto.getPatientMobile());
        patient.setHealthId(dto.getHealthId());
        patient.setPatientEmail(user.getEmail());

        return patientRepository.save(patient);

    }

}
