
package com.clearpath.service;

import com.clearpath.dto.request.CreateBacklogRequest;
import com.clearpath.dto.response.BacklogResponse;
import com.clearpath.entity.Backlog;
import com.clearpath.entity.NotificationType;
import com.clearpath.entity.StudentAcademicProfile;
import com.clearpath.entity.Subject;
import com.clearpath.entity.User;
import com.clearpath.exception.AcademicProfileNotFoundException;
import com.clearpath.repository.BacklogRepository;
import com.clearpath.repository.ExamAttemptRepository;
import com.clearpath.repository.StudentAcademicProfileRepository;
import com.clearpath.repository.SubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BacklogService {

    private final BacklogRepository backlogRepository;
    private final StudentAcademicProfileRepository studentAcademicProfileRepository;
    private final SubjectRepository subjectRepository;
    private final ExamAttemptRepository examAttemptRepository;
    private final NotificationService notificationService;

    @Transactional
    public BacklogResponse createBacklog(CreateBacklogRequest request) {

        User user = (User) SecurityContextHolder.getContext()
                .getAuthentication()
                .getPrincipal();

        StudentAcademicProfile profile = studentAcademicProfileRepository
                .findByUser(user)
                .orElseThrow(AcademicProfileNotFoundException::new);

        Subject subject = subjectRepository
                .findById(request.getSubjectId())
                .orElseThrow(() -> new RuntimeException("Subject not found."));

        Backlog existingBacklog = backlogRepository
                .findByStudentAcademicProfileAndSubject(profile, subject)
                .orElse(null);

        boolean isNewBacklog = existingBacklog == null;
        boolean wasActive = existingBacklog != null &&
                Boolean.TRUE.equals(existingBacklog.getActive());

        Backlog backlog = existingBacklog;

        if (backlog == null) {
            backlog = Backlog.builder()
                    .studentAcademicProfile(profile)
                    .subject(subject)
                    .backlogCreatedDate(LocalDate.now())
                    .totalAttempts(0)
                    .active(true)
                    .build();
        }

        backlog.setTotalAttempts(request.getTotalAttempts());
        backlog.setActive(request.getActive());

        if (Boolean.FALSE.equals(request.getActive())) {
            backlog.setBacklogClearedDate(LocalDate.now());
        } else {
            backlog.setBacklogClearedDate(null);
        }

        Backlog savedBacklog = backlogRepository.save(backlog);

        if (Boolean.TRUE.equals(savedBacklog.getActive())) {

            if (isNewBacklog) {
                notificationService.createNotification(
                        profile,
                        "New Backlog Added",
                        "A new backlog has been added: "
                                + subject.getSubjectName() + ".",
                        NotificationType.BACKLOG_ALERT
                );
            }

        } else if (wasActive) {

            notificationService.createNotification(
                    profile,
                    "Backlog Cleared",
                    "Congratulations! You have cleared "
                            + subject.getSubjectName() + ".",
                    NotificationType.BACKLOG_ALERT
            );
        }

        return mapToResponse(savedBacklog);
    }

    public List<BacklogResponse> getMyBacklogs() {

        User user = (User) SecurityContextHolder.getContext()
                .getAuthentication()
                .getPrincipal();

        StudentAcademicProfile profile = studentAcademicProfileRepository
                .findByUser(user)
                .orElseThrow(AcademicProfileNotFoundException::new);

        return backlogRepository.findByStudentAcademicProfile(profile)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional
    public void updateBacklogStatus(
            StudentAcademicProfile profile,
            Subject subject,
            boolean passed
    ) {

        Backlog backlog = backlogRepository
                .findByStudentAcademicProfileAndSubject(profile, subject)
                .orElse(null);

        long totalAttempts = examAttemptRepository
                .countByStudentAcademicProfileAndSubject(profile, subject);

        if (!passed) {

            if (backlog == null) {

                backlog = Backlog.builder()
                        .studentAcademicProfile(profile)
                        .subject(subject)
                        .backlogCreatedDate(LocalDate.now())
                        .totalAttempts((int) totalAttempts)
                        .active(true)
                        .build();

                backlogRepository.save(backlog);

                notificationService.createNotification(
                        profile,
                        "New Backlog Added",
                        "A new backlog has been added for "
                                + subject.getSubjectName() + ".",
                        NotificationType.BACKLOG_ALERT
                );

            } else {

                backlog.setTotalAttempts((int) totalAttempts);
                backlog.setActive(true);
                backlog.setBacklogClearedDate(null);

                backlogRepository.save(backlog);
            }

        } else {

            if (backlog != null &&
                    Boolean.TRUE.equals(backlog.getActive())) {

                backlog.setTotalAttempts((int) totalAttempts);
                backlog.setActive(false);
                backlog.setBacklogClearedDate(LocalDate.now());

                backlogRepository.save(backlog);

                notificationService.createNotification(
                        profile,
                        "Backlog Cleared",
                        "Congratulations! You have cleared "
                                + subject.getSubjectName() + ".",
                        NotificationType.BACKLOG_ALERT
                );
            }
        }
    }

    private BacklogResponse mapToResponse(Backlog backlog) {

        return BacklogResponse.builder()
                .id(backlog.getId())
                .subjectCode(backlog.getSubject().getSubjectCode())
                .subjectName(backlog.getSubject().getSubjectName())
                .totalAttempts(backlog.getTotalAttempts())
                .active(backlog.getActive())
                .backlogCreatedDate(backlog.getBacklogCreatedDate())
                .backlogClearedDate(backlog.getBacklogClearedDate())
                .build();
    }
}
