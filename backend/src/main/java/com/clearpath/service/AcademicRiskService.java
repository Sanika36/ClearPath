
package com.clearpath.service;

import com.clearpath.dto.response.AcademicRiskAssessment;
import com.clearpath.entity.AcademicRiskLevel;
import org.springframework.stereotype.Service;

@Service
public class AcademicRiskService {

    public AcademicRiskAssessment evaluateRisk(
            double cgpa,
            double passPercentage,
            int activeBacklogs
    ) {

        if (activeBacklogs >= 5 ||
                cgpa < 6.0 ||
                passPercentage < 50) {

            return AcademicRiskAssessment.builder()
                    .riskLevel(AcademicRiskLevel.CRITICAL)
                    .riskReason("Your academic record requires immediate attention. Meet your faculty advisor and prioritize clearing backlogs.")
                    .build();
        }

        if (activeBacklogs >= 3 ||
                cgpa < 7.0 ||
                passPercentage < 65) {

            return AcademicRiskAssessment.builder()
                    .riskLevel(AcademicRiskLevel.HIGH)
                    .riskReason("Your academic performance shows significant risk. Focus on clearing backlogs and improving results in upcoming examinations.")
                    .build();
        }

        if (activeBacklogs == 0 &&
                cgpa >= 8.0 &&
                passPercentage >= 80) {

            return AcademicRiskAssessment.builder()
                    .riskLevel(AcademicRiskLevel.LOW)
                    .riskReason("Your academic performance is excellent with no active backlogs and minimal academic concerns.")
                    .build();
        }

        return AcademicRiskAssessment.builder()
                .riskLevel(AcademicRiskLevel.MODERATE)
                .riskReason("Your academic performance is satisfactory, but there are areas that require improvement.")
                .build();
    }
}
