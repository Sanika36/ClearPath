
package com.clearpath.controller;

import com.clearpath.dto.response.AcademicAnalyticsResponse;
import com.clearpath.dto.response.ApiResponse;
import com.clearpath.dto.response.WeakSubjectResponse;
import com.clearpath.service.AcademicAnalyticsService;
import com.clearpath.service.WeakSubjectAnalysisService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class AcademicAnalyticsController {

    private final AcademicAnalyticsService academicAnalyticsService;
    private final WeakSubjectAnalysisService weakSubjectAnalysisService;

    // Get complete academic analytics
    @GetMapping
    public ResponseEntity<ApiResponse<AcademicAnalyticsResponse>> getAcademicAnalytics() {

        AcademicAnalyticsResponse response =
                academicAnalyticsService.getStudentAnalytics();

        return ResponseEntity.ok(
                ApiResponse.<AcademicAnalyticsResponse>builder()
                        .success(true)
                        .message("Academic analytics fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    // Get weak subject analysis
    @GetMapping("/weak-subjects")
    public ResponseEntity<ApiResponse<List<WeakSubjectResponse>>> getWeakSubjects() {

        List<WeakSubjectResponse> response =
                weakSubjectAnalysisService.getWeakSubjects();

        return ResponseEntity.ok(
                ApiResponse.<List<WeakSubjectResponse>>builder()
                        .success(true)
                        .message("Weak subject analysis fetched successfully.")
                        .data(response)
                        .build()
        );
    }
}
