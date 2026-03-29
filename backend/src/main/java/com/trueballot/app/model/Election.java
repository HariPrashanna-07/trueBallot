package com.trueballot.app.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "elections")
public class Election {

    @Id
    private String id;

    private String title;
    private String description;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Status status = Status.UPCOMING;

    public enum Status { UPCOMING, ACTIVE, CLOSED }
}
