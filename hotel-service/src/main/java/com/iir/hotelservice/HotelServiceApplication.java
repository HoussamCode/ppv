package com.iir.hotelservice;

import com.iir.hotelservice.entities.Hotel;
import com.iir.hotelservice.entities.Room;
import com.iir.hotelservice.enums.RoomStatus;
import com.iir.hotelservice.enums.RoomType;
import com.iir.hotelservice.repositories.HotelRepository;
import com.iir.hotelservice.repositories.RoomRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;

import java.util.Arrays;

@SpringBootApplication
@EnableDiscoveryClient
public class HotelServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(HotelServiceApplication.class, args);
    }

}