package com.iir.reservationservice.service;

import com.iir.reservationservice.dtos.ReservationResponseDTO;
import com.iir.reservationservice.entities.Reservation;

import java.util.List;

public interface ReservationService {

    ReservationResponseDTO createReservation(Reservation reservationRequest);
    //Reservation createReservation(Reservation reservationRequest);
    public void deleteReservation(Long id);
    //public Reservation updateReservation(Long id, Reservation newData);

    ReservationResponseDTO updateReservation(Long id, Reservation newData);
    ReservationResponseDTO getReservation(Long id);

    List<Reservation> getAllReservations();
}
