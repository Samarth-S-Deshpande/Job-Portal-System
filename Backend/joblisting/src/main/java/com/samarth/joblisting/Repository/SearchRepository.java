package com.samarth.joblisting.Repository;

import com.samarth.joblisting.Model.Post;

import java.util.List;

public interface SearchRepository {
    List<Post> findByText(String text);

}
