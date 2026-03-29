package com.trueballot.app.repository;

import com.trueballot.app.model.Election;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ElectionRepository extends MongoRepository<Election, String> {}
