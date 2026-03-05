package com.sam.taac.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/hello")
public class UserController {

    @GetMapping
    public String hello() {
        return "Spring Boot is running";
    }
}


// @Controller
// @RequestMapping("/home")
// class HomeController {

//     @GetMapping
//     public String home() {
//         return "home";
//     }
// }