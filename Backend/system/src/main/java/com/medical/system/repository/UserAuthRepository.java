package com.medical.system.repository;

import com.medical.system.entity.UserAuth;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserAuthRepository extends JpaRepository<UserAuth, Long> {
    Optional<UserAuth> findByEmail(String emailId);
    boolean existsByEmail(String emailId);
}
