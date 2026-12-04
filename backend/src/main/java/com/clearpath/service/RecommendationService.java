package com.clearpath.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;

@Service

public class RecommendationService {
    public List<String> generateRecommendations(
            double cgpa,
            double passPercentage,
            int activeBacklogs
    ) {

        List<String> recommendations = new ArrayList<>();

        if (activeBacklogs > 0) {
            recommendations.add("Prioritize clearing active backlogs.");
        }

        if (cgpa < 7.0) {
            recommendations.add("Focus on improving your CGPA in upcoming semesters.");
        }

        if (passPercentage < 70) {
            recommendations.add("Increase your pass percentage by strengthening weak subjects.");
        }

        if (recommendations.isEmpty()) {
            recommendations.add("Maintain your current academic performance.");
        }

        return recommendations;
    }

    }

