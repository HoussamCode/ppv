package com.iir.reservationservice.feignClient;

import com.iir.reservationservice.dtos.HotelDTO;
import com.iir.reservationservice.dtos.RoomDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@FeignClient(name = "hotel-service")
public interface HotelFeignClient {

    @GetMapping("/rooms/{id}")
    RoomDTO getRoomById(@PathVariable("id") Long id);

    @GetMapping("/rooms")
    List<RoomDTO> getRooms();

    @GetMapping("/hotels/{id}")
    HotelDTO getHotelById(@PathVariable("id") Long id);

    @GetMapping("/hotels")
    List<HotelDTO> getHotels();

    @PutMapping("/rooms/{id}/status") // correspond au PUT
    void updateRoomStatus(@PathVariable Long id, @RequestParam("status") String status);

}
