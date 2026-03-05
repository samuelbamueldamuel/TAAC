package com.sam.taac.Repos;

import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.sam.taac.models.Task; 

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    
}
