package com.medical.system.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController

public class HealthController {

    @GetMapping("Health")
    public String checkHealth(){
        return "System is running";
    }

}
