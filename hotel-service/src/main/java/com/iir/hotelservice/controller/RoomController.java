package com.iir.hotelservice.controller;

import com.iir.hotelservice.entities.Room;
import com.iir.hotelservice.enums.RoomStatus;
import com.iir.hotelservice.repositories.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/rooms")
@RequiredArgsConstructor
public class RoomController {

    private final RoomRepository roomRepository; // <- injection

    @PutMapping("/{id}/status") // <-- ici PATCH devient PUT
    public void updateStatus(@PathVariable Long id, @RequestParam RoomStatus status) {
        Room room = roomRepository.findById(id).orElseThrow();
        room.setStatus(status);
        roomRepository.save(room);
    }
}