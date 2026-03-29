package com.trueballot.app.controller;

import com.trueballot.app.dto.VoteResultDto;
import com.trueballot.app.service.VoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class VoteController {

    private final VoteService voteService;

    @PostMapping("/votes")
    public ResponseEntity<String> castVote(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, String> body) {
        String result = voteService.castVote(userDetails.getUsername(), body.get("electionId"), body.get("candidateId"));
        return ResponseEntity.ok(result);
    }

    @GetMapping("/results/{electionId}")
    public List<VoteResultDto> getResults(@PathVariable String electionId) {
        return voteService.getResults(electionId);
    }

    @GetMapping("/votes/check/{electionId}")
    public ResponseEntity<Boolean> hasVoted(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String electionId) {
        return ResponseEntity.ok(voteService.hasVoted(userDetails.getUsername(), electionId));
    }
}
