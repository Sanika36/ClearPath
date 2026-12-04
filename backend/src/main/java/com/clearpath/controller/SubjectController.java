package com.clearpath.controller;

import com.clearpath.dto.request.CreateSubjectRequest;
import com.clearpath.dto.response.ApiResponse;
import com.clearpath.dto.response.SubjectResponse;
import com.clearpath.service.SubjectService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/subjects")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class SubjectController {
    private final SubjectService subjectService;


        @PostMapping
        public ResponseEntity<ApiResponse<SubjectResponse>> createSubject(
                @Valid @RequestBody CreateSubjectRequest request) {

            SubjectResponse subjectResponse = subjectService.createSubject(request);

            ApiResponse<SubjectResponse> response = ApiResponse.<SubjectResponse>builder()
                    .success(true)
                    .message("Subject created successfully.")
                    .data(subjectResponse)
                    .build();

            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        }

    }


