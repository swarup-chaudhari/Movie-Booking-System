package com.example.demo.entities;

import java.util.List;



import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;



@Entity
public class Movie {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	private String title;
	private String genre;
	private String duration;
	private String language;
	@Column(length = 2000)
	private String description;
	private String poster_url;
	
	@OneToMany(mappedBy = "movie")
	private List<Seat> seats;
	
	public Movie() {
		
	}
	
	public Movie(Long id, String title, String genre, String duration, String language, String description,
			String poster_url,List<Seat>seats) {
		super();
		this.id = id;
		this.title = title;
		this.genre = genre;
		this.duration = duration;
		this.language = language;
		this.description = description;
		this.poster_url = poster_url;
		this.seats=seats;
	}

	public Movie(String title, String genre, String duration, String language, String description, String poster_url,List<Seat>seats) {
		super();
		this.title = title;
		this.genre = genre;
		this.duration = duration;
		this.language = language;
		this.description = description;
		this.poster_url = poster_url;
		this.seats=seats;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getGenre() {
		return genre;
	}

	public void setGenre(String genre) {
		this.genre = genre;
	}

	public String getDuration() {
		return duration;
	}

	public void setDuration(String duration) {
		this.duration = duration;
	}

	public String getLanguage() {
		return language;
	}

	public void setLanguage(String language) {
		this.language = language;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getPoster_url() {
		return poster_url;
	}

	public void setPoster_url(String poster_url) {
		this.poster_url = poster_url;
	}
	
	
	
	
}
