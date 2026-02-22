package com.medical.system.repository;

import com.medical.system.entity.AccessPermission;
import com.medical.system.entity.Hospital;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface AccessPermissionRepository extends JpaRepository<AccessPermission, Long> {
    //Optional<AccessPermission> findByPatientIdAndHospitalId(Long patientId, Long hospitalId);

    Optional<AccessPermission>
    findByPatientIdAndHospitalIdAndRevokedAtIsNull(Long patientId, Long hospitalId);

    @Query("""
        SELECT ap.hospital
        FROM AccessPermission ap
        WHERE ap.patient.id = :patientId
        AND ap.revokedAt IS NULL
    """)

    List<Hospital> findActiveHospitalsByPatientId(Long patientId);

    List<AccessPermission> findByPatientIdAndRevokedAtIsNull(Long patientId);
}

