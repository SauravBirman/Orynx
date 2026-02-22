package com.medical.system.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor

public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String healthId;

    @Column(nullable = false)
    private String patientName;

    @Column(unique = true, nullable = false)
    private String patientEmail;

    @Column(unique = true, nullable = false)
    private String patientMobile;

    private LocalDate patientDob;
    private String patientGender;

    @OneToOne
    private UserAuth userAuth;


    @OneToMany(mappedBy = "patient")
    private List<MedicalRecord> patientMedicalRecords;

    @OneToMany(mappedBy = "patient")
    private List<Appointment> patientAppointments;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
