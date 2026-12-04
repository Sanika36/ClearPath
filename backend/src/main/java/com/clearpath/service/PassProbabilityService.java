
package com.clearpath.service;

import com.clearpath.dto.response.PassProbabilityResponse;
import com.clearpath.entity.PassProbabilityLevel;
import org.springframework.stereotype.Service;

@Service
public class PassProbabilityService {

    public PassProbabilityResponse calculatePassProbability(
            double cgpa,
            double passPercentage,
            int activeBacklogs) {

        double cgpaScore = Math.max(0, Math.min(100, (cgpa / 10) * 100));
        double passScore = Math.max(0, Math.min(100, passPercentage));
        double backlogScore = Math.max(0, 100 - (activeBacklogs * 15));

        double probability =
                (cgpaScore * 0.4)
                        + (passScore * 0.4)
                        + (backlogScore * 0.2);

        probability = Math.max(0, Math.min(100, probability));

        PassProbabilityLevel probabilityLevel;
        String reason;

        if (probability >= 85) {
            probabilityLevel = PassProbabilityLevel.VERY_HIGH;
            reason = "Your academic performance is strong. ";

        } else if (probability >= 70) {
            probabilityLevel = PassProbabilityLevel.HIGH;
            reason = "Your academic performance is good. ";

        } else if (probability >= 55) {
            probabilityLevel = PassProbabilityLevel.MODERATE;
            reason = "Your academic performance needs improvement. ";

        } else if (probability >= 40) {
            probabilityLevel = PassProbabilityLevel.LOW;
            reason = "Your current academic performance indicates a low chance of success. ";

        } else {
            probabilityLevel = PassProbabilityLevel.VERY_LOW;
            reason = "Your academic record requires immediate attention. ";
        }

        if (activeBacklogs > 0) {
            reason += "You have " + activeBacklogs
                    + " active backlog(s). Focus on clearing them to improve your academic standing.";
        } else {
            reason += "You have no active backlogs. Maintain your academic performance.";
        }

        return PassProbabilityResponse.builder()
                .probability(probability)
                .probabilityLevel(probabilityLevel)
                .reason(reason)
                .build();
    }
}
