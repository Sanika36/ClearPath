package com.clearpath.dto.response;

import com.clearpath.entity.AcademicRiskLevel;
import com.clearpath.entity.PerformanceCategory;
import com.clearpath.entity.StudentAcademicProfile;
import com.clearpath.entity.User;
import com.clearpath.exception.AcademicProfileNotFoundException;
import com.clearpath.repository.StudentAcademicProfileRepository;
import lombok.*;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardResponse {

    private String studentName;
    private Double cgpa;
    private int currentSemester;

    private Double averageMarks;
    private Double passPercentage;
    private Double performanceIndex;
    private PerformanceCategory performanceCategory;
    private AcademicRiskLevel academicRiskLevel;

    private Integer activeBacklogs;

    private List<StudyAllocationResponse> studyPlan;

    private Integer unreadNotificationCount;
    private List<NotificationResponse> latestNotifications;

    private List<WeakSubjectResponse> weakSubjects;

    private List<String> recommendations;

    private PassProbabilityResponse passProbability;

    private RecoveryRoadmapResponse recoveryRoadmap;




}
