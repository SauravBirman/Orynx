package com.medical.system.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class AppointmentResponseDTO {
    private Long id;
    private LocalDateTime appointmentTime;

    private Long doctorId;
    private String doctorName;

    private String patientHealthId;
    private String patientName;

    private Long hospitalId;
    private String hospitalName;
}

