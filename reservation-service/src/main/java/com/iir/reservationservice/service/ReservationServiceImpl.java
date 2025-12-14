package com.iir.reservationservice.service;

import com.iir.reservationservice.dtos.HotelDTO;
import com.iir.reservationservice.dtos.ReservationResponseDTO;
import com.iir.reservationservice.dtos.RoomDTO;
import com.iir.reservationservice.entities.Reservation;
import com.iir.reservationservice.enums.ReservationStatus;
import com.iir.reservationservice.feignClient.HotelFeignClient;
import com.iir.reservationservice.mapper.ReservationMapper;
import com.iir.reservationservice.repositories.ReservationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ReservationServiceImpl implements ReservationService {

    private final ReservationRepository reservationRepository;
    private final HotelFeignClient hotelFeignClient;

//    @Override
//    public Reservation createReservation(Reservation reservationRequest) {
//
//        RoomDTO room = hotelFeignClient.getRoomById(reservationRequest.getRoomId());
//        if (room == null) {
//            throw new RuntimeException("La chambre n'existe pas !");
//        }
//
//        boolean isBooked = !reservationRepository.findOverlappingReservations(
//                reservationRequest.getRoomId(),
//                reservationRequest.getStartDate(),
//                reservationRequest.getEndDate()
//        ).isEmpty();
//
//        if (isBooked) {
//            throw new RuntimeException("La chambre est déjà réservée sur cette période !");
//        }
//
//        HotelDTO hotel = hotelFeignClient.getHotelById(room.getHotelId());
//        reservationRequest.setHotelId(hotel.getId());
//
//        long days = ChronoUnit.DAYS.between(
//                reservationRequest.getStartDate(),
//                reservationRequest.getEndDate()
//        );
//
//        double total = days * room.getPricePerNight();
//        reservationRequest.setTotalPrice(total);
//
//        reservationRequest.setStatus(ReservationStatus.CONFIRMEE);
//
//        return reservationRepository.save(reservationRequest);
//    }

    @Override
    public ReservationResponseDTO createReservation(Reservation reservationRequest) {

        // Vérifier la chambre
        RoomDTO room = hotelFeignClient.getRoomById(reservationRequest.getRoomId());
        if (room == null) {
            throw new RuntimeException("La chambre n'existe pas !");
        }

        // Vérifier la disponibilité
        boolean isBooked = !reservationRepository.findOverlappingReservations(
                reservationRequest.getRoomId(),
                reservationRequest.getStartDate(),
                reservationRequest.getEndDate()
        ).isEmpty();

        if (isBooked) {
            throw new RuntimeException("La chambre est déjà réservée sur cette période !");
        }

        // Récupérer l'hôtel directement depuis la réservation
        HotelDTO hotel = hotelFeignClient.getHotelById(reservationRequest.getHotelId());

        // Calculer le prix total
        long days = ChronoUnit.DAYS.between(
                reservationRequest.getStartDate(),
                reservationRequest.getEndDate()
        );

        if (days <= 0) {
            throw new RuntimeException("La date de fin doit être après la date de début !");
        }

        double total = days * room.getPricePerNight();
        reservationRequest.setTotalPrice(total);

        reservationRequest.setStatus(ReservationStatus.CONFIRMEE);

        // Sauvegarder la réservation
        Reservation saved = reservationRepository.save(reservationRequest);

        // Mettre à jour le statut de la chambre seulement après la création
        hotelFeignClient.updateRoomStatus(reservationRequest.getRoomId(), "RESERVEE");


        // Retourner la réponse enrichie
        return ReservationMapper.toDTO(saved, hotel, room);
    }





    @Override
    public ReservationResponseDTO updateReservation(Long id, Reservation newData) {
        Reservation existing = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Réservation introuvable !"));

        // Vérifier modification des dates
        if (!existing.getStartDate().equals(newData.getStartDate()) ||
                !existing.getEndDate().equals(newData.getEndDate())) {

            List<Reservation> conflicts = reservationRepository.findOverlappingReservations(
                    existing.getRoomId(),
                    newData.getStartDate(),
                    newData.getEndDate()
            );
            boolean conflict = conflicts.stream()
                    .anyMatch(r -> !r.getId().equals(existing.getId())); // Exclure la réservation actuelle

            if (conflict) {
                throw new RuntimeException("Impossible : cette chambre est déjà réservée sur cette nouvelle période !");
            }

            existing.setStartDate(newData.getStartDate());
            existing.setEndDate(newData.getEndDate());
        }

        // Mettre à jour les autres champs (toujours)
        existing.setClientName(newData.getClientName());
        existing.setReservedRooms(newData.getReservedRooms());

        // Recalculer le prix
        RoomDTO room = hotelFeignClient.getRoomById(existing.getRoomId());
        long days = ChronoUnit.DAYS.between(existing.getStartDate(), existing.getEndDate());
        if (days <= 0) {
            throw new RuntimeException("La date de fin doit être après la date de début !");
        }
        existing.setTotalPrice(days * room.getPricePerNight() * existing.getReservedRooms());

        // Sauvegarder
        Reservation updated = reservationRepository.save(existing);

        // Récupérer l'hôtel pour réponse enrichie
        HotelDTO hotel = hotelFeignClient.getHotelById(existing.getHotelId());

        return ReservationMapper.toDTO(updated, hotel, room);
    }



    @Override
    public void deleteReservation(Long id) {
        if (!reservationRepository.existsById(id)) {
            throw new RuntimeException("Réservation introuvable !");
        }
        reservationRepository.deleteById(id);
    }
    @Override
    public ReservationResponseDTO getReservation(Long id) {

        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow();

        HotelDTO hotel = hotelFeignClient.getHotelById(reservation.getHotelId());
        RoomDTO room = hotelFeignClient.getRoomById(reservation.getRoomId());

        return ReservationMapper.toDTO(reservation, hotel, room);
    }


    @Override
    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }
}

