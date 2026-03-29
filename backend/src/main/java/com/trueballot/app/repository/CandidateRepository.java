package com.trueballot.app.repository;

import com.trueballot.app.model.Candidate;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface CandidateRepository extends MongoRepository<Candidate, String> {
    List<Candidate> findByElectionId(String electionId);
    void deleteByElectionId(String electionId);
}
