package com.clearpath.service;

import com.clearpath.dto.response.NotificationResponse;
import com.clearpath.entity.Notification;
import com.clearpath.entity.NotificationType;
import com.clearpath.entity.StudentAcademicProfile;
import com.clearpath.exception.NotificationNotFoundException;
import com.clearpath.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public Notification createNotification(
            StudentAcademicProfile studentAcademicProfile,
            String title,
            String message,
            NotificationType type
    ) {

        Notification notification = Notification.builder()
                .studentAcademicProfile(studentAcademicProfile)
                .title(title)
                .message(message)
                .type(type)
                .build();

        return notificationRepository.save(notification);
    }

    public List<NotificationResponse> getStudentNotifications(
            StudentAcademicProfile studentAcademicProfile
    ) {

        List<Notification> notifications =
                notificationRepository
                        .findByStudentAcademicProfileOrderByCreatedAtDesc(
                                studentAcademicProfile
                        );

        return notifications.stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<NotificationResponse> getUnreadNotifications(
            StudentAcademicProfile studentAcademicProfile
    ) {

        List<Notification> notifications =
                notificationRepository
                        .findByStudentAcademicProfileAndIsReadFalseOrderByCreatedAtDesc(
                                studentAcademicProfile
                        );

        return notifications.stream()
                .map(this::mapToResponse)
                .toList();
    }

    public Notification markAsRead(
            Long notificationId,
            StudentAcademicProfile studentAcademicProfile
    ) {

        Notification notification = notificationRepository
                .findByIdAndStudentAcademicProfile(
                        notificationId,
                        studentAcademicProfile
                )
                .orElseThrow(NotificationNotFoundException::new);

        notification.setIsRead(true);

        return notificationRepository.save(notification);
    }

    private NotificationResponse mapToResponse(
            Notification notification
    ) {

        return NotificationResponse.builder()
                .id(notification.getId())
                .title(notification.getTitle())
                .message(notification.getMessage())
                .type(notification.getType())
                .isRead(notification.getIsRead())
                .createdAt(notification.getCreatedAt())
                .build();
    }
}