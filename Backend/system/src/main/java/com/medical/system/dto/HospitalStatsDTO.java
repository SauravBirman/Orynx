package com.medical.system.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class HospitalStatsDTO {
    private int totalDoctors;
    private int totalPatients;
    private int todayAppointments;
    private int pendingAppointments;
}
