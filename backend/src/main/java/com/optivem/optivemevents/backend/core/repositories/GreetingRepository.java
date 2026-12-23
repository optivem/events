package com.optivem.optivemevents.backend.core.repositories;

import com.optivem.optivemevents.backend.core.entities.Greeting;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GreetingRepository extends JpaRepository<Greeting, Long> {
}
