package com.trueballot.app.service;

import com.trueballot.app.model.*;
import com.trueballot.app.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ElectionService {

    private final ElectionRepository electionRepository;
    private final CandidateRepository candidateRepository;

    public List<Election> getAllElections() { return electionRepository.findAll(); }

    public Election getElection(String id) {
        return electionRepository.findById(id).orElseThrow(() -> new RuntimeException("Election not found"));
    }

    public Election createElection(Election election) { return electionRepository.save(election); }

    public Election updateElection(String id, Election updated) {
        Election existing = getElection(id);
        existing.setTitle(updated.getTitle());
        existing.setDescription(updated.getDescription());
        existing.setStartTime(updated.getStartTime());
        existing.setEndTime(updated.getEndTime());
        existing.setStatus(updated.getStatus());
        return electionRepository.save(existing);
    }

    public void deleteElection(String id) {
        candidateRepository.deleteByElectionId(id);
        electionRepository.deleteById(id);
    }

    public List<Candidate> getCandidates(String electionId) { return candidateRepository.findByElectionId(electionId); }

    public Candidate addCandidate(String electionId, Candidate candidate) {
        getElection(electionId);
        candidate.setElectionId(electionId);
        return candidateRepository.save(candidate);
    }

    public void deleteCandidate(String candidateId) { candidateRepository.deleteById(candidateId); }
}
