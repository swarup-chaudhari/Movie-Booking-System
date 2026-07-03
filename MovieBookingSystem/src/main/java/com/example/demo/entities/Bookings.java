package com.example.demo.entities;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Bookings {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	String username;
	private LocalDateTime bookingTime;
	
	@ManyToOne
	@JoinColumn(name = "movie_id")
	private Movie movie;
	
	
	@ManyToOne
	@JoinColumn(name = "seat_id")
	private Seat seat;
	
	
	public Bookings() {
		
	}


	public Bookings(Long id, String username, LocalDateTime bookingTime, Movie movie, Seat seat) {
		super();
		this.id = id;
		this.username = username;
		this.bookingTime = bookingTime;
		this.movie = movie;
		this.seat = seat;
	}


	public Bookings(String username, LocalDateTime bookingTime, Movie movie, Seat seat) {
		super();
		this.username = username;
		this.bookingTime = bookingTime;
		this.movie = movie;
		this.seat = seat;
	}


	public Long getId() {
		return id;
	}


	public void setId(Long id) {
		this.id = id;
	}


	public String getUsername() {
		return username;
	}


	public void setUsername(String username) {
		this.username = username;
	}


	public LocalDateTime getBookingTime() {
		return bookingTime;
	}


	public void setBookingTime(LocalDateTime bookingTime) {
		this.bookingTime = bookingTime;
	}


	public Movie getMovie() {
		return movie;
	}


	public void setMovie(Movie movie) {
		this.movie = movie;
	}


	public Seat getSeat() {
		return seat;
	}


	public void setSeat(Seat seat) {
		this.seat = seat;
	}
	
	
	
	
	
	

}
