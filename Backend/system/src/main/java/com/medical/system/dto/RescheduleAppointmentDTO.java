package com.medical.system.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class RescheduleAppointmentDTO {

    private Long appointmentId;
    private LocalDateTime newTime;

}
