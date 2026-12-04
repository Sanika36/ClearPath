
package com.clearpath.service;

import com.clearpath.dto.response.*;
import com.clearpath.entity.*;
import com.clearpath.exception.AcademicProfileNotFoundException;
import com.clearpath.repository.BacklogRepository;
import com.clearpath.repository.ExamAttemptRepository;
import com.clearpath.repository.StudentAcademicProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AcademicAnalyticsService {

    private final StudentAcademicProfileRepository
            studentAcademicProfileRepository;

    private final ExamAttemptRepository
            examAttemptRepository;

    private final BacklogRepository
            backlogRepository;

    private final PerformanceCalculationService
            performanceCalculationService;

    private final AcademicRiskService academicRiskService;

    private final RecommendationService recommendationService;

    private final WeakSubjectAnalysisService weakSubjectAnalysisService;

    private final StudyAllocationService studyAllocationService;

    private final PassProbabilityService passProbabilityService;

    private final BacklogRecoveryRoadmapService backlogRecoveryRoadmapService;

    public AcademicAnalyticsResponse getStudentAnalytics() {

        User user = (User) SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        StudentAcademicProfile profile =
                studentAcademicProfileRepository
                        .findByUser(user)
                        .orElseThrow(
                                AcademicProfileNotFoundException::new
                        );

        List<ExamAttempt> examAttempts =
                examAttemptRepository.findByStudentAcademicProfile(profile);

        List<Double> marks = examAttempts.stream()
                .map(ExamAttempt::getTotalMarks)
                .collect(Collectors.toList());

        double averageMarks =
                performanceCalculationService.calculateAverageMarks(marks);

        int totalSubjects = examAttempts.size();

        int passedSubjects = (int) examAttempts.stream()
                .filter(examAttempt ->
                        Boolean.TRUE.equals(examAttempt.getPassed()))
                .count();

        double passPercentage =
                performanceCalculationService.calculatePasspercentage(
                        totalSubjects,
                        passedSubjects
                );

        double cgpa = profile.getCgpa();

        int activeBacklogs = backlogRepository
                .findByStudentAcademicProfileAndActive(profile, true)
                .size();

        PassProbabilityResponse passProbability =
                passProbabilityService.calculatePassProbability(
                        cgpa,
                        passPercentage,
                        activeBacklogs
                );

        AcademicRiskAssessment academicRiskAssessment =
                academicRiskService.evaluateRisk(
                        cgpa,
                        passPercentage,
                        activeBacklogs
                );

        double performanceIndex =
                performanceCalculationService
                        .calculateAcademicPerformanceIndex(
                                cgpa,
                                passPercentage,
                                activeBacklogs
                        );

        List<String> recommendations =
                recommendationService.generateRecommendations(
                        cgpa,
                        passPercentage,
                        activeBacklogs
                );

        // Generate weak subject analysis
        List<WeakSubjectResponse> weakSubjects =
                weakSubjectAnalysisService.getWeakSubjects();

        // Generate study plan
        List<StudyAllocationResponse> studyPlan =
                studyAllocationService.generateStudyPlan(weakSubjects);

        // Calculate total recommended weekly study hours
        int totalStudyHours = studyPlan.stream()
                .mapToInt(StudyAllocationResponse::getRecommendedHoursPerWeek)
                .sum();

        // Generate recovery roadmap using the study plan's total hours
        RecoveryRoadmapResponse recoveryRoadmap =
                backlogRecoveryRoadmapService.generateRoadmap(
                        activeBacklogs,
                        passProbability.getProbability(),
                        academicRiskAssessment.getRiskLevel(),
                        totalStudyHours
                );

        PerformanceCategory performanceCategory =
                performanceCalculationService
                        .classifyPerformance(performanceIndex);

        return AcademicAnalyticsResponse.builder()
                .averageMarks(averageMarks)
                .passPercentage(passPercentage)
                .cgpa(cgpa)
                .performanceIndex(performanceIndex)
                .performanceCategory(performanceCategory)
                .academicRiskLevel(academicRiskAssessment.getRiskLevel())
                .academicRiskReason(academicRiskAssessment.getRiskReason())
                .recommendations(recommendations)
                .weakSubjectResponses(weakSubjects)
                .studyPlan(studyPlan)
                .passProbability(passProbability)
                .recoveryRoadmap(recoveryRoadmap)
                .build();
    }
}
