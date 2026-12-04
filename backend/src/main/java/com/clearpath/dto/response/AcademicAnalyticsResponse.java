package com.clearpath.dto.response;

import com.clearpath.entity.AcademicRiskLevel;
import com.clearpath.entity.PerformanceCategory;
import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class AcademicAnalyticsResponse {
    private double averageMarks;

    private double passPercentage;

    private double cgpa;

    private double performanceIndex;

    private PerformanceCategory performanceCategory;

    private AcademicRiskLevel academicRiskLevel;

    private String academicRiskReason;

    private List<String> recommendations;

    private List<WeakSubjectResponse>weakSubjectResponses;

    private List<StudyAllocationResponse>studyPlan;

    private PassProbabilityResponse passProbability;

    private RecoveryRoadmapResponse recoveryRoadmap;



}
