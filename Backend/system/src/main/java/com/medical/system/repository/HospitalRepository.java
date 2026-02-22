package com.medical.system.repository;

import com.medical.system.entity.Hospital;
import com.medical.system.entity.UserAuth;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface HospitalRepository extends JpaRepository<Hospital, Long> {
    //Optional<Hospital> findById(Long hospitalId);
    Optional<Hospital> findByAdmin(UserAuth user);
    boolean existsByAdmin(UserAuth user);
}
