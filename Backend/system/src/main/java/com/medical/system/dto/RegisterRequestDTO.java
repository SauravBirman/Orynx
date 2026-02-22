package com.medical.system.dto;

import com.medical.system.Enum.Role;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegisterRequestDTO {

    private Role role;
    private String email;
    private String password;

}

