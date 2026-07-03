package com.example.demo.controller;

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

import com.example.demo.entities.Bookings;
import com.example.demo.service.BookingService;

@RestController
@RequestMapping("/bookings")
@CrossOrigin
public class BookingController {

	@Autowired
	BookingService bookingService;
	
	@GetMapping
	public List<Bookings> getAllBookings(){
		return bookingService.getAllBookings();
	}
	
	@GetMapping("/{id}")
	public Bookings getBookingById(@PathVariable("id")Long id) {
		return bookingService.getBookingsById(id);
	}
	
	@PostMapping
	public String addBookings(@RequestBody() Bookings bookings) {
		return bookingService.addBookings(bookings);
	}
	
	@PutMapping("/{id}")
	public String updateBookings(@RequestBody()Bookings bookings,@PathVariable("id")Long id) {
		return bookingService.updateBookings(bookings,id);
	}
	
	@DeleteMapping("/{id}")
	public String deleteBooking(@PathVariable("id")Long id) {
		return bookingService.deleteBookings(id);
	}
	
	
}
