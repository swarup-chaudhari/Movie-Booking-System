package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entities.Movie;
import com.example.demo.repository.MovieRepository;

@Service

public class MovieService {
	@Autowired
	MovieRepository movieRepository;

	public List<Movie> getAllMovies() {
		// TODO Auto-generated method stub
		return movieRepository.findAll();
	}

	public Movie getMovieById(Long id) {
		// TODO Auto-generated method stub
		return movieRepository.findById(id).orElse(null);
	}

	public String addMovies(Movie movie) {
		// TODO Auto-generated method stub
		movieRepository.save(movie);
		return "Movie Added Successfully";
	}

	public String updateMovies(Movie movie, Long id) {
		// TODO Auto-generated method stub
		Movie existing=movieRepository.findById(id).orElse(null);
		
		if(existing==null) {
			return "Movie does not exist";
		}
		
		existing.setTitle(movie.getTitle());
		existing.setGenre(movie.getGenre());
		existing.setDuration(movie.getDuration());
		existing.setDescription(movie.getDescription());
		existing.setLanguage(movie.getLanguage());
		existing.setPoster_url(movie.getPoster_url());
		
		movieRepository.save(existing);
		return "Movie Updated Successfully";
	}

	public String deleteMovie(Long id) {
		// TODO Auto-generated method stub
		movieRepository.deleteById(id);
		return "Movie Deleted Successfully";
	}

}
