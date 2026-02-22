package com.medical.system.controllers;


import com.medical.system.dto.AppointmentResponseDTO;
import com.medical.system.dto.CreateAppointmentDTO;
import com.medical.system.dto.CreateDoctorDTO;
import com.medical.system.dto.PatientResponse;
import com.medical.system.entity.*;
import com.medical.system.service.HospitalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/hospital")
public class HospitalController {

    @Autowired
    private HospitalService hospitalService;

    /* ===============================
       Register hospital (one-time)
       =============================== */
    @PostMapping("/register")
    public Hospital registerHospital(
            @RequestParam String name,
            Authentication auth) {

        return hospitalService.registerHospital(
                auth.getName(),
                name
        );
    }

    /* ===============================
       Add doctor under hospital
       =============================== */
    @PostMapping("/doctors")
    public Doctor addDoctor(
            @RequestBody CreateDoctorDTO dto,
            Authentication auth) {

        return hospitalService.addDoctor(
                auth.getName(),        // hospital admin identity
                dto.getName(),
                dto.getSpecialization(),
                dto.getEmail(),
                dto.getPassword()
        );
    }

    /* ===============================
       View hospital doctors
       =============================== */
    @GetMapping("/doctors")
    public List<Doctor> getDoctors(Authentication auth) {

        return hospitalService.getHospitalDoctors(auth.getName());
        
    }

    /* ===============================
       Create appointment
       =============================== */
    @PostMapping("/appointments")
    public AppointmentResponseDTO createAppointment(
            @RequestBody CreateAppointmentDTO dto,
            Authentication auth) {

        return hospitalService.createAppointment(
                auth.getName(),
                dto
        );
    }

    /* ===============================
       View hospital patients
       =============================== */
    @GetMapping("/patients")
    public List<PatientResponse> getPatients(Authentication auth) {
        return hospitalService.getHospitalPatients(auth.getName());
    }

    /* ===============================
       Hospital dashboard stats
       =============================== */
    @GetMapping("/stats")
    public com.medical.system.dto.HospitalStatsDTO stats(Authentication auth) {
        return hospitalService.getHospitalStats(auth.getName());
    }

    @PatchMapping("/doctors/{id}/status")
    public Doctor toggleDoctorStatus(@PathVariable Long id,
                                     Authentication auth) {
        return hospitalService.toggleDoctorStatus(auth.getName(), id);
    }

    @DeleteMapping("/doctors/{id}")
    public void deleteDoctor(@PathVariable Long id,
                             Authentication auth) {
        hospitalService.deleteDoctor(auth.getName(), id);
    }

    @GetMapping("appointments")
    public List<AppointmentResponseDTO> getHospitalAppointments(Authentication auth) {
        return hospitalService.getHospitalAppointments(auth.getName());
    }

}
