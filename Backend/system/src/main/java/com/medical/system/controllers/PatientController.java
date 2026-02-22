package com.medical.system.controllers;

import com.medical.system.dto.CreatePatientDTO;
import com.medical.system.entity.AccessPermission;
import com.medical.system.entity.Appointment;
import com.medical.system.entity.MedicalRecord;
import com.medical.system.entity.Patient;
import com.medical.system.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("patient")

public class PatientController {

    @Autowired
    private PatientService patientService;

    /* ===============================
       View own profile
       =============================== */
    @GetMapping("/me")
    public Patient myProfile(Authentication auth) {
        return patientService.getMyProfile(auth.getName());
    }

    /* ===============================
       View own medical records
       =============================== */
    @GetMapping("/records")
    public List<MedicalRecord> myRecords(Authentication auth) {
        return patientService.findAllRecordsByEmail(auth.getName());
    }

    /* ===============================
       View own appointments
       =============================== */
    @GetMapping("/appointments")
    public List<Appointment> myAppointments(Authentication auth) {
        return patientService.getMyAppointment(auth.getName());
    }

    /* ===============================
       Grant hospital access
       =============================== */
    @PostMapping("/consent/grant")
    public void grantConsent(
            @RequestParam Long hospitalId,
            Authentication auth) {

        patientService.grantHospitalAccess(auth.getName(), hospitalId);
    }

    /* ===============================
       Revoke hospital access
       =============================== */
    @PostMapping("/consent/revoke")
    public void revokeConsent(
            @RequestParam Long hospitalId,
            Authentication auth) {

        patientService.rewokePermission(auth.getName(), hospitalId);
    }

    /* ===============================
       View active consents
       =============================== */
    @GetMapping("/consent/active")
    public List<AccessPermission> activeConsents(Authentication auth) {
        return patientService.getActiveConsents(auth.getName());
    }

    @PostMapping("/create-profile")
    public Patient createProfile(
            @RequestBody CreatePatientDTO dto,
            Authentication auth
    ) {
        return patientService.createPatient(auth.getName(), dto);
    }

}

