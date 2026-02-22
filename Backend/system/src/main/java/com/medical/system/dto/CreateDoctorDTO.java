package com.medical.system.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateDoctorDTO {
    private String name;
    private String specialization;
    private String email;
    private String password;
}
