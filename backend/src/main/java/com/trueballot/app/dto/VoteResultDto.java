package com.trueballot.app.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class VoteResultDto {
    private String candidateId;
    private String candidateName;
    private Long voteCount;
}
