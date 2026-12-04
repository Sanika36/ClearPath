
package com.clearpath.service;

import com.clearpath.dto.response.RecoveryRoadmapResponse;
import com.clearpath.entity.AcademicRiskLevel;
import com.clearpath.entity.RecoveryDifficulty;
import org.springframework.stereotype.Service;

@Service
public class BacklogRecoveryRoadmapService {

    public RecoveryRoadmapResponse generateRoadmap(
            int activeBacklogs,
            double passProbability,
            AcademicRiskLevel riskLevel,
            int totalStudyHours) {

        RecoveryDifficulty difficulty;
        int semesters;
        int subjectsPerSemester;
        String strategy;

        if (activeBacklogs <= 2 && passProbability >= 80) {

            difficulty = RecoveryDifficulty.EASY;
            semesters = 1;
            subjectsPerSemester = activeBacklogs;

            strategy = "Attempt all active backlogs in the next semester while maintaining your current academic performance.";

        } else if (activeBacklogs <= 4 && passProbability >= 60) {

            difficulty = RecoveryDifficulty.MODERATE;
            semesters = 2;
            subjectsPerSemester = 2;

            strategy = "Prioritize older backlogs first and maintain consistent weekly preparation.";

        } else if (activeBacklogs <= 6 && passProbability >= 40) {

            difficulty = RecoveryDifficulty.DIFFICULT;
            semesters = 3;
            subjectsPerSemester = 2;

            strategy = "Focus on clearing difficult backlog subjects first while avoiding new backlogs.";

        } else {

            difficulty = RecoveryDifficulty.VERY_DIFFICULT;
            semesters = 4;
            subjectsPerSemester = 2;

            strategy = "Immediate academic intervention is required. Build a strict study schedule and seek faculty guidance.";
        }

        if (riskLevel == AcademicRiskLevel.HIGH) {

            strategy += " Reduce extracurricular commitments and prioritize backlog subjects.";

        } else if (riskLevel == AcademicRiskLevel.MODERATE) {

            strategy += " Maintain consistent weekly revision to prevent additional backlogs.";
        }

        return RecoveryRoadmapResponse.builder()
                .estimatedSemesters(semesters)
                .recommendedSubjectsPerSemester(subjectsPerSemester)
                .targetStudyHoursPerWeek(totalStudyHours)
                .recoveryDifficulty(difficulty)
                .strategy(strategy)
                .build();
    }
}
