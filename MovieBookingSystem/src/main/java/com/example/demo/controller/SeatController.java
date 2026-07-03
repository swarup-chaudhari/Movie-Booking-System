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

import com.example.demo.entities.Seat;
import com.example.demo.service.SeatService;

@RestController
@RequestMapping("/seat")
@CrossOrigin(origins = "http://localhost:5173")
public class SeatController {
	
	@Autowired 
	SeatService seatService;
	
	@GetMapping
	public List<Seat> getAllSeat(){
		return seatService.getAllSeat();
	}
	
	@GetMapping("/{id}")
	public Seat getSeatById(@PathVariable("id")Long id) {
		return seatService.getSeatById(id);
	}
	
	@PostMapping
	public String AddSeat(@RequestBody() Seat seat) {
		return seatService.AddSeat(seat);
	}
	
	@PutMapping("/{id}")
	public String updateSeat(@RequestBody() Seat seat,@PathVariable("id")Long id) {
		return seatService.updateSeat(seat,id);
	}
	
	@DeleteMapping("/{id}")
	public String DeleteSeat(@PathVariable("id") Long id) {
		return seatService.deleteSeat(id);
	}
	

}
