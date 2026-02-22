package com.medical.system.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UploadHospitalReportDTO {
    private Long patientId;
    private String notes;
}

