package com.example.demo.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entities.Movie;
import com.example.demo.service.MovieService;
@CrossOrigin
@RestController
@RequestMapping("/movies")
public class MovieController {
	
	@Autowired
	MovieService movieService;
	
	@GetMapping
	public List<Movie> getAllMovies(){
		return movieService.getAllMovies();
	}
	
	@GetMapping("/{id}")
	public Movie getMovieById(@PathVariable("id")Long id) {
		return movieService.getMovieById(id);
	}
	
	@PostMapping
	public String AddMovies(@RequestBody() Movie movie) {
		return movieService.addMovies(movie);
	}
	
	@PutMapping("/{id}")
	public String updateMovies(@RequestBody() Movie movie,@PathVariable("id")Long id) {
		return movieService.updateMovies(movie,id);
	}
	
	@DeleteMapping("/{id}")
	public String DeleteMovie(@PathVariable("id")Long id) {
		return movieService.deleteMovie(id);
	}

}
