package com.medical.system.dto;


import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateMedicalRecordDTO {

    private Long appointmentId;
    private String diagnosis;
    private String notes;

    // getters & setters
}

