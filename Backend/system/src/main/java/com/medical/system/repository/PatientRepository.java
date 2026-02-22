package com.medical.system.repository;

import com.medical.system.entity.Patient;
import com.medical.system.entity.UserAuth;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface PatientRepository extends JpaRepository<Patient, Long> {
    Optional<Patient> findByHealthId(String healthId);
    Optional<Patient> findByUserAuth(UserAuth userAuth);
    @Query("""
        select distinct a.patient
        from Appointment a
        where a.hospital.id = :hospitalId
    """)
    List<Patient> findPatientsByHospitalId(Long hospitalId);

    boolean existsByUserAuth(UserAuth user);

    //List<Patient> findByHospitalId(Long hospitalId);
}
