package com.trueballot.app.controller;

import com.trueballot.app.model.*;
import com.trueballot.app.service.ElectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ElectionController {

    private final ElectionService electionService;

    @GetMapping("/elections")
    public List<Election> getAll() { return electionService.getAllElections(); }

    @GetMapping("/elections/{id}")
    public Election getOne(@PathVariable String id) { return electionService.getElection(id); }

    @GetMapping("/elections/{id}/candidates")
    public List<Candidate> getCandidates(@PathVariable String id) { return electionService.getCandidates(id); }

    @PostMapping("/admin/elections")
    public Election create(@RequestBody Election election) { return electionService.createElection(election); }

    @PutMapping("/admin/elections/{id}")
    public Election update(@PathVariable String id, @RequestBody Election election) { return electionService.updateElection(id, election); }

    @DeleteMapping("/admin/elections/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        electionService.deleteElection(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/admin/elections/{id}/candidates")
    public Candidate addCandidate(@PathVariable String id, @RequestBody Candidate candidate) {
        return electionService.addCandidate(id, candidate);
    }

    @DeleteMapping("/admin/candidates/{id}")
    public ResponseEntity<Void> deleteCandidate(@PathVariable String id) {
        electionService.deleteCandidate(id);
        return ResponseEntity.noContent().build();
    }
}
