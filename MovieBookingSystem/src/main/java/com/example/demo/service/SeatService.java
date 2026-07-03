package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entities.Seat;
import com.example.demo.repository.SeatRepository;

@Service
public class SeatService {

	@Autowired
	SeatRepository seatRepository;
	public List<Seat> getAllSeat() {
		// TODO Auto-generated method stub
		return seatRepository.findAll();
	}
	public Seat getSeatById(Long id) {
		// TODO Auto-generated method stub
		return seatRepository.findById(id).orElse(null);
	}
	public String AddSeat(Seat seat) {
		// TODO Auto-generated method stub
		 seatRepository.save(seat);
		 return "Seat Added Successfully";
	}
	public String updateSeat(Seat seat, Long id) {
		// TODO Auto-generated method stub
		Seat existing=seatRepository.findById(id).orElse(null);
		
		if(existing==null) {
			return "Seat does not exist";
		}
		
		existing.setMovie(seat.getMovie());
		existing.setSeat_number(seat.getSeat_number());
		existing.setStatus(seat.getStatus());
		
		seatRepository.save(existing);
		
		
		return "Seat Updated Successfully";
	}
	public String deleteSeat(Long id) {
		// TODO Auto-generated method stub
		seatRepository.deleteById(id);
		return "Seat Deleted Successfully";
	}

}
