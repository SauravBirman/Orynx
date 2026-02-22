package com.medical.system.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PatientResponse {

    private Long id;
    private String name;
    private String email;
    private String mobile;
    private String healthId;
    private String gender;
}
