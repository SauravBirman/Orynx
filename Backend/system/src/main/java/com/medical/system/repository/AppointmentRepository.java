package com.medical.system.repository;

import com.medical.system.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByDoctorId(Long doctorId);
    List<Appointment> findByPatientId(Long patientId);
    Optional<Appointment> findByIdAndDoctorId(Long appointmentId, Long doctorId);
    List<Appointment> findByHospitalId(Long hospitalId);
    List<Appointment> findByHospitalIdAndStatus(Long hospitalId, com.medical.system.Enum.Status status);
    List<Appointment> findByHospitalIdAndDateTimeBetween(Long hospitalId, java.time.LocalDateTime start, java.time.LocalDateTime end);
}
