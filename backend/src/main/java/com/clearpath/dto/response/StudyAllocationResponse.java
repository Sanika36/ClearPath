package com.clearpath.dto.response;

import com.clearpath.entity.StudyPriority;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class StudyAllocationResponse {

    private String subjectName;

    private Integer recommendedHoursPerWeek;

    private StudyPriority priority;

    private String reason;

}