package com.medical.system.entity;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor

public class MedicalRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Patient patient;

    @ManyToOne
    private Doctor doctor;

    @ManyToOne
    private Hospital hospital;

    private String diagnosis;

    @Column(length = 2000)
    private String notes;

    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "medicalRecord")
    private List<ReportFile> reportFiles;

    @OneToMany(mappedBy = "medicalRecord")
    private List<Prescription> prescriptions;
}

