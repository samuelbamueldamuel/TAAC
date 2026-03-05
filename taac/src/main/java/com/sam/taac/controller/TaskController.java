package com.sam.taac.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.sam.taac.Repos.TaskRepository;
import com.sam.taac.models.Task;



@Controller
@RequestMapping("/tasks")
public class TaskController {

    @Autowired
    private TaskRepository taskRepository;

    

    @GetMapping
    public String tasks(Model model) {
        List<Task> allTasks = taskRepository.findAll();
        model.addAttribute("tasks", allTasks);
        return "TaskManager";

    }
    @PostMapping("/add")
    public String addTask(@RequestParam("taskName") String taskName) {
        Task newTask = new Task(taskName);
        taskRepository.save(newTask);
        return "redirect:/tasks";
    }

    @PostMapping("/clear")
    public String clearAllTasks() {
        taskRepository.deleteAll();
        return "redirect:/tasks";
    }

    @PostMapping("/update")
    public String updateTask(@RequestParam("taskId") Long taskId,
                              @RequestParam("taskName") String taskName,
                              @RequestParam(value = "time", required = false) Long time,
                              @RequestParam(value = "urgency", required = false) String urgency) {
        Task existingTask = taskRepository.findById(taskId).orElse(null);
        if (existingTask != null) {
            existingTask.setName(taskName);
            existingTask.setTime(time);
            existingTask.setUrgency(urgency);
            taskRepository.save(existingTask);
        }
        return "redirect:/tasks";
    }
}
