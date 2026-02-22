package com.medical.system.dto;

import lombok.Getter;
import lombok.Setter;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

@Getter
@Setter
public class CreateAppointmentDTO {
    @NotBlank
    private String healthId;   // patient identifier

    @NotNull
    private Long doctorId;

    @NotNull
    private LocalDateTime appointmentTime;
}
