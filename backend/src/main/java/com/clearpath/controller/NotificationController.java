package com.clearpath.controller;

import com.clearpath.dto.response.ApiResponse;
import com.clearpath.dto.response.NotificationResponse;
import com.clearpath.entity.StudentAcademicProfile;
import com.clearpath.entity.User;
import com.clearpath.exception.AcademicProfileNotFoundException;
import com.clearpath.repository.StudentAcademicProfileRepository;
import com.clearpath.service.NotificationService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/api/notifications")
@RestController
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class NotificationController {

    private final NotificationService notificationService;

    private final StudentAcademicProfileRepository
            studentAcademicProfileRepository;

    private StudentAcademicProfile getCurrentStudentProfile() {

        User user = (User) SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();

        return studentAcademicProfileRepository
                .findByUser(user)
                .orElseThrow(AcademicProfileNotFoundException::new);
    }

    @GetMapping
    public ApiResponse<List<NotificationResponse>> getStudentNotifications() {

        StudentAcademicProfile profile = getCurrentStudentProfile();

        List<NotificationResponse> notifications =
                notificationService.getStudentNotifications(profile);

        return ApiResponse.<List<NotificationResponse>>builder()
                .success(true)
                .message("Notifications fetched successfully")
                .data(notifications)
                .build();
    }

    @GetMapping("/unread")
    public ApiResponse<List<NotificationResponse>> getUnreadNotifications() {

        StudentAcademicProfile profile = getCurrentStudentProfile();

        List<NotificationResponse> notifications =
                notificationService.getUnreadNotifications(profile);

        return ApiResponse.<List<NotificationResponse>>builder()
                .success(true)
                .message("Unread notifications fetched successfully")
                .data(notifications)
                .build();
    }

    @PatchMapping("/{notificationId}/read")
    public ApiResponse<Void> markAsRead(
            @PathVariable Long notificationId
    ) {

        StudentAcademicProfile profile = getCurrentStudentProfile();

        notificationService.markAsRead(notificationId, profile);

        return ApiResponse.<Void>builder()
                .success(true)
                .message("Notification marked as read")
                .data(null)
                .build();
    }
}