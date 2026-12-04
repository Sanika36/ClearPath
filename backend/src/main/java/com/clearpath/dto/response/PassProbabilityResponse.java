package com.clearpath.dto.response;
import com.clearpath.entity.PassProbabilityLevel;
import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PassProbabilityResponse {

    private Double probability;

    private PassProbabilityLevel probabilityLevel;

    private String reason;

}