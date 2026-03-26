package com.samarth.joblisting;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        System.out.println("CONFIG LOADED"); // debug
        SpringApplication.run(Application.class, args);
    }
}
