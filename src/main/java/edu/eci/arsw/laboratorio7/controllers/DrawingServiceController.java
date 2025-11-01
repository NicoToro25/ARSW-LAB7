package edu.eci.arsw.laboratorio7.controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/*
Agrupa los endpoints (métodos que atienden peticiones HTTP)
 */

@RestController // Indica que es un controlador REST.

public class DrawingServiceController {

    /*
    Vincula el método siguiente a un endpoint HTTP
     */
    @RequestMapping(
            value = "/status", // Especifica la ruta
            method = RequestMethod.GET, // Solon atiende peticiones GET
            produces = "application/json" // Indica que la respuesta será de tipo JSON
    )

    /*
    Este metodo devuelve un string en formato JSON con un mensaje de saludo, la fecha actual, la hora actual, y un mensaje indicando que el servidor está funcionando.
     */
    public String status() {
        return  "{\"status\":\"Greetings from Spring Boot. "
                + java.time.LocalDate.now() + ", "
                + java.time.LocalTime.now()
                + ". " + "The server is Running!\"}";
    }

}
