package com.medical.system.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class CreatePatientDTO {
    @NotBlank
    private String patientName;

    @NotNull
    private LocalDate patientDob;

    @NotBlank
    private String patientGender;

    @NotBlank
    private String patientMobile;

    @NotBlank
    private String healthId;
}
