package com.trueballot.app.service;

import com.trueballot.app.dto.VoteResultDto;
import com.trueballot.app.model.*;
import com.trueballot.app.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VoteService {

    private final VoteRepository voteRepository;
    private final UserRepository userRepository;
    private final ElectionRepository electionRepository;
    private final CandidateRepository candidateRepository;

    public String castVote(String username, String electionId, String candidateId) {
        User user = userRepository.findByUsername(username).orElseThrow();
        Election election = electionRepository.findById(electionId)
                .orElseThrow(() -> new RuntimeException("Election not found"));

        if (election.getStatus() != Election.Status.ACTIVE)
            throw new RuntimeException("Election is not active");
        if (voteRepository.existsByUserIdAndElectionId(user.getId(), electionId))
            throw new RuntimeException("You have already voted in this election");

        Candidate candidate = candidateRepository.findById(candidateId)
                .orElseThrow(() -> new RuntimeException("Candidate not found"));
        if (!candidate.getElectionId().equals(electionId))
            throw new RuntimeException("Candidate does not belong to this election");

        Vote vote = new Vote();
        vote.setUserId(user.getId());
        vote.setElectionId(electionId);
        vote.setCandidateId(candidateId);
        vote.setCandidateName(candidate.getName());
        vote.setVotedAt(LocalDateTime.now());
        voteRepository.save(vote);
        return "Vote cast successfully";
    }

    public List<VoteResultDto> getResults(String electionId) {
        List<Vote> votes = voteRepository.findByElectionId(electionId);
        Map<String, long[]> tally = new LinkedHashMap<>();
        for (Vote v : votes) {
            tally.computeIfAbsent(v.getCandidateId(), k -> new long[]{0})[0]++;
        }
        return tally.entrySet().stream().map(e -> {
            String name = votes.stream()
                    .filter(v -> v.getCandidateId().equals(e.getKey()))
                    .findFirst().map(Vote::getCandidateName).orElse("Unknown");
            return new VoteResultDto(e.getKey(), name, e.getValue()[0]);
        }).collect(Collectors.toList());
    }

    public boolean hasVoted(String username, String electionId) {
        User user = userRepository.findByUsername(username).orElseThrow();
        return voteRepository.existsByUserIdAndElectionId(user.getId(), electionId);
    }
}
