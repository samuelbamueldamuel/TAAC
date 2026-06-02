package com.sam.taac.controller;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/calendar")
public class CalendarController {

    private static final Logger logger = LoggerFactory.getLogger(CalendarController.class);

    @GetMapping
    public String redirectToCurrentMonth() {
        logger.info("Redirecting to current month calendar");
        String currentMonth = java.time.LocalDate.now().format(java.time.format.DateTimeFormatter.ofPattern("MM"));
        return "redirect:/calendar/month/" + currentMonth;
    }

    @GetMapping("/month/{month}")
    public String getCalendar(@PathVariable String month) {
        return "calendar";
    }
    @GetMapping("/day/{day}/month/{month}")
    public String getDay(@PathVariable int day, @PathVariable String month) {
        return "day";
    }
}



