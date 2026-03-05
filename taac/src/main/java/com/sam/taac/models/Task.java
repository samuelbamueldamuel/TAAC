package com.sam.taac.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private Long time;
    private String urgency;
    public Task() {
    }

    public Task(String name, Long time, String urgency) {
        this.name = name;
        this.time = time;
        this.urgency = urgency;
    }
    public Task(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public Long getTime() {
        return time;
    }

    public String getUrgency() {
        return urgency;
    }

    public void setTime(Long time) {
        this.time = time;
    }

    public void setUrgency(String urgency) {
        this.urgency = urgency;
    }

    public void setName(String name) {
        this.name = name;
    }
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
}
