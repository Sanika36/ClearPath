package com.clearpath.service;

import com.clearpath.entity.PerformanceCategory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PerformanceCalculationService {
    public double calculateAverageMarks(List<Double> marks){
        if(marks==null || marks.isEmpty()){
            return 0.0;
        }
        double total =0;
        for(Double mark:marks){
            total+=mark;
        }
        return roundToOneDecimal(total / marks.size());
    }
    public double calculatePasspercentage(int totalSubjects,int passedSubjects){
        if(totalSubjects<=0){
            return 0.0;
        }
        double passPercentage = (passedSubjects * 100.0) / totalSubjects;

        return roundToOneDecimal(passPercentage);
    }

    public double calculateGradePoint(double totalMarks){
        if(totalMarks>=90){
            return 10;
        }
        if(totalMarks>=80){
            return 9;
        }
        if(totalMarks>=70){
            return 8;
        }
        if(totalMarks>=60){
            return 7;
        }
        if(totalMarks>=50){
            return 6;
        }
        if(totalMarks>=40){
            return 5;
        }
        return 0;
    }
    public double calculateSGPA(
            List<Integer>gradePoints,
            List<Integer>credits){
        if(gradePoints==null || credits==null){
            return 0.0;
        }
        if(gradePoints.isEmpty() || credits.isEmpty()){
            return 0.0;
        }
        if(gradePoints.size()!=credits.size()){
            throw new IllegalArgumentException(
                    "Grade points and credits must have the same size.");
        }
        int totalCredits=0;
        int weightedGradePoints=0;
        for(int i=0;i<gradePoints.size();i++){
            weightedGradePoints+=gradePoints.get(i) * credits.get(i);
            totalCredits+=credits.get(i);
        }
        if(totalCredits==0){
            return 0.0;
        }
        return roundToOneDecimal((double) weightedGradePoints / totalCredits);
    }

    public double calculateCGPA(List<Double>sgpas){
        if(sgpas ==null || sgpas.isEmpty()){
            return 0.0;
        }
        double total=0.0;
        for(Double sgpa:sgpas){
            total+=sgpa;
        }
        return roundToOneDecimal(total / sgpas.size());
    }
    public double calculateAcademicPerformanceIndex(
            double cgpa,
            double passPercentage,
            int activeBacklogs){
        double cgpaScore=(cgpa / 10.0)*50;

        double passScore=(passPercentage/100.0)*40;

        double backlogPenalty=activeBacklogs *10;
        double performanceIndex =
                cgpaScore + passScore - backlogPenalty;

        return roundToOneDecimal(Math.max(0.0, performanceIndex));

    }
    public PerformanceCategory classifyPerformance(double performanceIndex){
        if(performanceIndex>=85){
            return PerformanceCategory.EXCELLENT;
        }
        if(performanceIndex>=70){
            return PerformanceCategory.GOOD;
        }
        if(performanceIndex>=55){
            return PerformanceCategory.AVERAGE;
        }
        if(performanceIndex>=40){
            return PerformanceCategory.AT_RISK;
        }
        return PerformanceCategory.CRITICAL;
    }
    private double roundToOneDecimal(double value) {
        return Math.round(value * 10.0) / 10.0;
    }

}
