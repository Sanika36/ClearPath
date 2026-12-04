package com.clearpath.repository;

import com.clearpath.entity.Notification;
import com.clearpath.entity.StudentAcademicProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findByStudentAcademicProfileOrderByCreatedAtDesc(
            StudentAcademicProfile studentAcademicProfile
    );

    List<Notification> findByStudentAcademicProfileAndIsReadFalseOrderByCreatedAtDesc(
            StudentAcademicProfile studentAcademicProfile
    );

    // Find notification only if it belongs to the given student
    Optional<Notification> findByIdAndStudentAcademicProfile(
            Long id,
            StudentAcademicProfile studentAcademicProfile
    );
}