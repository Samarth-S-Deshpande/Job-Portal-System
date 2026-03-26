package com.samarth.joblisting.Controller;


import com.samarth.joblisting.Model.Post;
import com.samarth.joblisting.Repository.PostRepository;
import com.samarth.joblisting.Repository.SearchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("welcome/v1")
public class PostController {

    @Autowired
    private PostRepository repo;
    @Autowired
    private SearchRepository repoo;

    @GetMapping("/posts")
        public List<Post> getAllPosts(){

        return repo.findAll();
    }
    @GetMapping("/posts/{text}")
    public List<Post> searchPosts(@PathVariable String text){

        return repoo.findByText(text);
    }
    @PostMapping("/post")
    public Post addPost(@RequestBody Post post){


        return repo.save(post);
    }



}
