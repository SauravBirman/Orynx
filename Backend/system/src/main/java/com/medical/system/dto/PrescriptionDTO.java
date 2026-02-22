package com.medical.system.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PrescriptionDTO {

    private String medicineName;
    private String dosage;
    private String duration;

    // getters & setters
}
