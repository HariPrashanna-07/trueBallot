package com.trueballot.app.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import java.time.LocalDateTime;

@Data
@Document(collection = "votes")
@CompoundIndex(name = "user_election_unique", def = "{'userId': 1, 'electionId': 1}", unique = true)
public class Vote {

    @Id
    private String id;

    private String userId;
    private String electionId;
    private String candidateId;
    private String candidateName;
    private LocalDateTime votedAt = LocalDateTime.now();
}
