package com.medical.system.service;

import com.medical.system.Enum.DoctorStatus;
import com.medical.system.Enum.Role;
import com.medical.system.Enum.Status;
import com.medical.system.dto.AppointmentResponseDTO;
import com.medical.system.dto.CreateAppointmentDTO;
import com.medical.system.dto.PatientResponse;
import com.medical.system.entity.*;
import com.medical.system.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class HospitalService {

    @Autowired
    private UserAuthRepository userAuthRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private HospitalRepository hospitalRepository;

    @Autowired
    private AccessPermissionRepository accessPermissionRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private MedicalRecordRepository medicalRecordRepository;




    private UserAuth getHospitalAdmin(String email) {

        UserAuth admin = userAuthRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (admin.getRole() != Role.HOSPITAL_ADMIN) {
            throw new RuntimeException("Access denied: Not hospital admin");
        }

        return admin;
    }

    private Hospital getHospitalForAdmin(String email) {

        UserAuth admin = getHospitalAdmin(email);

        return hospitalRepository.findByAdmin(admin)
                .orElseThrow(() -> new RuntimeException("Hospital not registered"));
    }



    public Hospital registerHospital(String loggedEmail, String hospitalName){
        UserAuth admin = getHospitalAdmin(loggedEmail);

        if(hospitalRepository.existsByAdmin(admin)){
            throw new RuntimeException("Denied! Already exist hospital with this admin");
        }

        Hospital hospital = new Hospital();
        hospital.setAdmin(admin);
        hospital.setName(hospitalName);
        return hospitalRepository.save(hospital);
    }

    public Doctor addDoctor(String loggedEmail,
                            String doctorName,
                            String doctorSpecialization,
                            String doctorEmail,
                            String rawPassword){

        if (userAuthRepository.existsByEmail(doctorEmail)) {
            throw new RuntimeException("Doctor email already exists");
        }

        //UserAuth admin = getHospitalAdmin(loggedEmail);

        Hospital hospital = getHospitalForAdmin(loggedEmail);

        UserAuth doctorAuth = new UserAuth();
        doctorAuth.setEmail(doctorEmail);
        doctorAuth.setPassword(rawPassword);
        doctorAuth.setRole(Role.DOCTOR);

        userAuthRepository.save(doctorAuth);

        Doctor doctor = new Doctor();
        doctor.setName(doctorName);
        doctor.setSpecialization(doctorSpecialization);
        doctor.setHospital(hospital);
        doctor.setUserAuth(doctorAuth);
        doctor.setStatus(DoctorStatus.ACTIVE);

        return doctorRepository.save(doctor);

    }

    public Patient getAuthorizedPatientForHospital(String loggedEmail, String healthId){
        Hospital hospital = getHospitalForAdmin(loggedEmail);

        Patient patient = patientRepository.findByHealthId(healthId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        boolean allowed = accessPermissionRepository
                .findByPatientIdAndHospitalIdAndRevokedAtIsNull(
                        patient.getId(), hospital.getId()
                ).isPresent();

        if(!allowed){
            throw new RuntimeException("Patient has not granted access");
        }

        return patient;

    }

    public AppointmentResponseDTO createAppointment(String loggedEmail, CreateAppointmentDTO dto){

        Hospital hospital = getHospitalForAdmin(loggedEmail);

        Doctor doctor = doctorRepository.findById(dto.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        if (!doctor.getHospital().getId().equals(hospital.getId())) {
            throw new RuntimeException("Doctor does not belong to this hospital");
        }

        Patient patient = patientRepository.findByHealthId(dto.getHealthId())
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        boolean allowed = accessPermissionRepository
                .findByPatientIdAndHospitalIdAndRevokedAtIsNull(
                        patient.getId(), hospital.getId()
                ).isPresent();

        if(!allowed){
            throw new RuntimeException("Patient has not granted access");
        }

        Appointment appointment = new Appointment();
        appointment.setHospital(hospital);
        appointment.setDoctor(doctor);
        appointment.setPatient(patient);
        appointment.setDateTime(dto.getAppointmentTime());
        appointment.setStatus(Status.BOOKED);

        Appointment saved = appointmentRepository.save(appointment);

        return addMappingToAppointmentDTO(saved);
    }

    private AppointmentResponseDTO addMappingToAppointmentDTO(Appointment appointment){
        AppointmentResponseDTO dto = new AppointmentResponseDTO();
        dto.setId(appointment.getId());
        dto.setAppointmentTime(appointment.getDateTime());

        dto.setPatientHealthId(appointment.getPatient().getHealthId());
        dto.setPatientName(appointment.getPatient().getPatientName());

        dto.setDoctorId(appointment.getDoctor().getId());
        dto.setDoctorName(appointment.getDoctor().getName());

        dto.setHospitalId(appointment.getHospital().getId());
        dto.setHospitalName(appointment.getHospital().getName());

        return dto;

    }

    public MedicalRecord createMedicalRecord(String loggedEmail, Long patientId, String notes){
        UserAuth user = userAuthRepository.findByEmail(loggedEmail)
                .orElseThrow(() -> new RuntimeException("Admin does not exist"));

        if(user.getRole() != Role.HOSPITAL_ADMIN){
            throw new RuntimeException("Unauthorized");
        }

        Hospital hospital = hospitalRepository.findByAdmin(user)
                .orElseThrow(() -> new RuntimeException("Hospital Not linked"));



        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        boolean allowed = accessPermissionRepository
                .findByPatientIdAndHospitalIdAndRevokedAtIsNull(
                        patient.getId(), hospital.getId()
                ).isPresent();

        if(!allowed){
            throw new RuntimeException("Patient has not granted access");
        }

        MedicalRecord medicalRecord = new MedicalRecord();
        medicalRecord.setHospital(hospital);
        medicalRecord.setPatient(patient);
        medicalRecord.setNotes(notes);
        medicalRecord.setCreatedAt(LocalDateTime.now());
        return medicalRecordRepository.save(medicalRecord);
    }

    public List<Doctor> getHospitalDoctors(String loggedEmail){
        Hospital hospital = getHospitalForAdmin(loggedEmail);

        return doctorRepository.findByHospitalId(hospital.getId());
    }

//    public List<Patient> getHospitalPatients(String loggedEmail){
//        Hospital hospital = getHospitalForAdmin(loggedEmail);
//
//        return patientRepository.findPatientsByHospitalId(hospital.getId());
//    }

    public com.medical.system.dto.HospitalStatsDTO getHospitalStats(String loggedEmail) {
        Hospital hospital = getHospitalForAdmin(loggedEmail);
        Long hid = hospital.getId();

        int totalDoctors = doctorRepository.findByHospitalId(hid).size();
        int totalPatients = patientRepository.findPatientsByHospitalId(hid).size();

        java.time.LocalDateTime startOfDay = java.time.LocalDate.now().atStartOfDay();
        java.time.LocalDateTime endOfDay = startOfDay.plusDays(1);

        int todayAppointments = appointmentRepository.findByHospitalIdAndDateTimeBetween(hid, startOfDay, endOfDay).size();

        int pendingAppointments = appointmentRepository.findByHospitalIdAndStatus(hid, Status.BOOKED).size();

        return new com.medical.system.dto.HospitalStatsDTO(totalDoctors, totalPatients, todayAppointments, pendingAppointments);
    }

    public Doctor toggleDoctorStatus(String loggedEmail, Long doctorId){
        Hospital hospital = getHospitalForAdmin(loggedEmail);

        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        if (!doctor.getHospital().getId().equals(hospital.getId())) {
            throw new RuntimeException("Doctor does not belong to this hospital");
        }

        doctor.setStatus(
                doctor.getStatus()== DoctorStatus.ACTIVE
                        ? DoctorStatus.INACTIVE
                        : DoctorStatus.ACTIVE
        );

        return doctorRepository.save(doctor);
    }

    public void deleteDoctor(String loggedEmail, Long doctorId){
        Hospital hospital = getHospitalForAdmin(loggedEmail);

        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        if (!doctor.getHospital().getId().equals(hospital.getId())) {
            throw new RuntimeException("Doctor does not belong to this hospital");
        }

        doctorRepository.delete(doctor);
    }

    public List<PatientResponse> getHospitalPatients(String email) {

        Hospital hospital = getHospitalForAdmin(email);

        List<Patient> patients =
                patientRepository.findPatientsByHospitalId(hospital.getId());

        return patients.stream()
                .map(this::mapToResponse)
                .toList();
    }

    private PatientResponse mapToResponse(Patient patient) {

        return PatientResponse.builder()
                .id(patient.getId())
                .name(patient.getPatientName())
                .email(patient.getPatientEmail())
                .mobile(patient.getPatientMobile())
                .healthId(patient.getHealthId())
                .gender(patient.getPatientGender())
                .build();
    }

    public List<AppointmentResponseDTO> getHospitalAppointments(String name) {
        Hospital hospital = getHospitalForAdmin(name);

        List<Appointment> appointments = appointmentRepository.findByHospitalId(hospital.getId());

        return appointments.stream()
                .map(this::addMappingToAppointmentDTO)
                .toList();
    }
}
