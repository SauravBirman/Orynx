package com.medical.system.controllers;

import com.medical.system.dto.CreateMedicalRecordDTO;
import com.medical.system.dto.PrescriptionDTO;
import com.medical.system.entity.Appointment;
import com.medical.system.entity.MedicalRecord;
import com.medical.system.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/doctor")
public class DoctorController {

    @Autowired
    private DoctorService doctorService;

    /* ===============================
       View doctor’s appointment list
       =============================== */

    @GetMapping("/appointments")
    public List<Appointment> getMyAppointments(Authentication auth) {

        String email = auth.getName();

        return doctorService.getAppointmentList(email);
    }

    /* ===============================
       Create diagnosis + medical record
       =============================== */

    @PostMapping("/records")
    public MedicalRecord createMedicalRecord(
            @RequestBody CreateMedicalRecordDTO dto,
            Authentication auth) {

        String email = auth.getName();

        return doctorService.createMedicalRecord(
                email,
                dto.getAppointmentId(),
                dto.getNotes(),
                dto.getDiagnosis()
        );
    }

    /* ===============================
       Add prescription to record
       =============================== */

    @PostMapping("/records/{recordId}/prescriptions")
    public void addPrescription(@PathVariable Long recordId,
                                @RequestBody PrescriptionDTO dto,
                                Authentication auth) {

        String email = auth.getName();

        doctorService.addPrescription(
                email,
                recordId,
                dto.getMedicineName(),
                dto.getDosage(),
                dto.getDuration()
        );
    }
}
