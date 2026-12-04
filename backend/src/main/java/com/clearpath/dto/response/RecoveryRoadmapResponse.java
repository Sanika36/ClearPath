package com.clearpath.dto.response;

import com.clearpath.entity.RecoveryDifficulty;
import lombok.*;

@Getter
@Setter
@RequiredArgsConstructor
@AllArgsConstructor
@Builder
public class RecoveryRoadmapResponse {

    private Integer estimatedSemesters;

    private Integer recommendedSubjectsPerSemester;

    private Integer targetStudyHoursPerWeek;

    private RecoveryDifficulty recoveryDifficulty;

    private String strategy;
}
