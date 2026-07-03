package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entities.Bookings;
import com.example.demo.entities.Seat;
import com.example.demo.repository.BookingRepository;
import com.example.demo.repository.SeatRepository;

@Service
public class BookingService {

	@Autowired
	BookingRepository bookingRepository;

	@Autowired
	SeatRepository seatRepository;

	public List<Bookings> getAllBookings() {
		// TODO Auto-generated method stub
		return bookingRepository.findAll();
	}

	public Bookings getBookingsById(Long id) {
		// TODO Auto-generated method stub
		return bookingRepository.findById(id).orElse(null);
	}

	public String addBookings(Bookings bookings) {

		Seat seat = bookings.getSeat();

		seat.setStatus("Not Available");

		seatRepository.save(seat);

		bookingRepository.save(bookings);

		return "Booking Added Successfully";
	}

	public String updateBookings(Bookings bookings, Long id) {
		// TODO Auto-generated method stub
		Bookings existing = bookingRepository.findById(id).orElse(null);

		if (existing == null) {
			return "Booking Not Found";
		}

		existing.setUsername(bookings.getUsername());
		existing.setBookingTime(bookings.getBookingTime());
		existing.setMovie(bookings.getMovie());
		existing.setSeat(bookings.getSeat());

		bookingRepository.save(existing);

		return "Booking Updated Successfully";

	}

	public String deleteBookings(Long id) {
		// TODO Auto-generated method stub
		bookingRepository.deleteById(id);
		return "Booking Deleted Successfully";
	}

}
