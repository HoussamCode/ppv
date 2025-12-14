package com.iir.reservationservice.mapper;

import com.iir.reservationservice.dtos.HotelDTO;
import com.iir.reservationservice.dtos.ReservationResponseDTO;
import com.iir.reservationservice.dtos.RoomDTO;
import com.iir.reservationservice.entities.Reservation;

public class ReservationMapper {

    public static ReservationResponseDTO toDTO(
            Reservation reservation,
            HotelDTO hotel,
            RoomDTO room
    ) {
        ReservationResponseDTO dto = new ReservationResponseDTO();
        dto.setId(reservation.getId());
        dto.setClientName(reservation.getClientName());
        dto.setStartDate(reservation.getStartDate());
        dto.setEndDate(reservation.getEndDate());
        dto.setReservedRooms(reservation.getReservedRooms());
        dto.setTotalPrice(reservation.getTotalPrice());
        dto.setStatus(reservation.getStatus());
        dto.setHotel(hotel);
        dto.setRoom(room);
        return dto;
    }
}
