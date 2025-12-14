package com.iir.reservationservice.dtos;

import com.iir.reservationservice.enums.ReservationStatus;
import lombok.Data;

import java.time.LocalDate;

@Data
public class ReservationResponseDTO {

    private Long id;
    private String clientName;
    private LocalDate startDate;
    private LocalDate endDate;
    private int reservedRooms;
    private double totalPrice;
    private ReservationStatus status;

    private HotelDTO hotel;
    private RoomDTO room;
}

