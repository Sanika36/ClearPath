
package com.clearpath.service;

import com.clearpath.dto.response.StudyAllocationResponse;
import com.clearpath.dto.response.WeakSubjectResponse;
import com.clearpath.entity.StudyPriority;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StudyAllocationService {

    List<StudyAllocationResponse> generateStudyPlan(
            List<WeakSubjectResponse> weakSubjects) {

        List<StudyAllocationResponse> studyPlan = new ArrayList<>();

        for (WeakSubjectResponse subject : weakSubjects) {

            StudyPriority priority;
            int hours;
            String reason;

            Double latestMarks = subject.getLatestMarks();

            if (subject.getAttempts() >= 3 ||
                    (latestMarks != null && latestMarks < 35)) {

                priority = StudyPriority.HIGH;
                hours = 12;
                reason = "Multiple failed attempts or consistently low marks require immediate attention.";

            } else if (subject.getAttempts() == 2 ||
                    (latestMarks != null && latestMarks < 40)) {

                priority = StudyPriority.MEDIUM;
                hours = 8;
                reason = "Needs additional practice before the next examination.";

            } else {

                priority = StudyPriority.LOW;
                hours = 5;
                reason = "Maintain regular revision to strengthen understanding.";
            }

            studyPlan.add(
                    StudyAllocationResponse.builder()
                            .subjectName(subject.getSubjectName())
                            .recommendedHoursPerWeek(hours)
                            .priority(priority)
                            .reason(reason)
                            .build()
            );
        }

        return studyPlan;
    }
}
