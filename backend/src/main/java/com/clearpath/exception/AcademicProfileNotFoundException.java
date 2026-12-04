package com.clearpath.exception;

public class AcademicProfileNotFoundException extends RuntimeException {

    public AcademicProfileNotFoundException(){
        super ("Academic profile not found");
    }
    public AcademicProfileNotFoundException(String message){
        super(message);
    }
}
