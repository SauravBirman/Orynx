package com.medical.system.repository;

import com.medical.system.entity.Doctor;
import com.medical.system.entity.UserAuth;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    List<Doctor> findByHospitalId(Long hospitalId);
    Optional<Doctor> findByUserAuth(UserAuth userAuth);
}
