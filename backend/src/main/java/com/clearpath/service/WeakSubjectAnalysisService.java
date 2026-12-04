
package com.clearpath.service;

import com.clearpath.dto.response.WeakSubjectResponse;
import com.clearpath.entity.Backlog;
import com.clearpath.entity.ExamAttempt;
import com.clearpath.entity.StudentAcademicProfile;
import com.clearpath.entity.Subject;
import com.clearpath.entity.User;
import com.clearpath.exception.AcademicProfileNotFoundException;
import com.clearpath.repository.BacklogRepository;
import com.clearpath.repository.ExamAttemptRepository;
import com.clearpath.repository.StudentAcademicProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WeakSubjectAnalysisService {

    private final StudentAcademicProfileRepository studentAcademicProfileRepository;
    private final ExamAttemptRepository examAttemptRepository;
    private final BacklogRepository backlogRepository;

    @Transactional(readOnly = true)
    public List<WeakSubjectResponse> getWeakSubjects() {

        User user = (User) SecurityContextHolder.getContext()
                .getAuthentication()
                .getPrincipal();

        StudentAcademicProfile profile =
                studentAcademicProfileRepository
                        .findByUser(user)
                        .orElseThrow(AcademicProfileNotFoundException::new);

        // Fetch all exam attempts of the student
        List<ExamAttempt> examAttempts =
                examAttemptRepository.findByStudentAcademicProfile(profile);

        // Fetch only active backlogs
        List<Backlog> activeBacklogs =
                backlogRepository.findByStudentAcademicProfileAndActive(
                        profile, true
                );

        // Group exam attempts using subject ID
        Map<Long, List<ExamAttempt>> attemptsBySubject =
                examAttempts.stream()
                        .collect(Collectors.groupingBy(
                                attempt -> attempt.getSubject().getId()
                        ));

        // Store active backlogs using subject ID
        Map<Long, Backlog> backlogsBySubject =
                activeBacklogs.stream()
                        .collect(Collectors.toMap(
                                backlog -> backlog.getSubject().getId(),
                                backlog -> backlog,
                                (existing, replacement) -> existing
                        ));

        // Combine subject IDs from both sources
        Set<Long> subjectIds = new LinkedHashSet<>();
        subjectIds.addAll(attemptsBySubject.keySet());
        subjectIds.addAll(backlogsBySubject.keySet());

        List<WeakSubjectResponse> weakSubjects = new ArrayList<>();

        for (Long subjectId : subjectIds) {

            List<ExamAttempt> attempts =
                    attemptsBySubject.getOrDefault(subjectId, List.of());

            Backlog backlog = backlogsBySubject.get(subjectId);

            // Find the latest exam attempt
            ExamAttempt latestAttempt = attempts.stream()
                    .max(Comparator.comparing(ExamAttempt::getAttemptNumber))
                    .orElse(null);

            Double latestMarks = latestAttempt != null
                    ? latestAttempt.getTotalMarks()
                    : null;

            boolean hasActiveBacklog = backlog != null;

            boolean latestAttemptFailed =
                    latestAttempt != null
                            && !Boolean.TRUE.equals(latestAttempt.getPassed());

            boolean marksAreLow =
                    latestAttempt != null && latestMarks < 40.0;

            // Include only weak subjects or subjects with active backlogs
            if (!hasActiveBacklog
                    && !latestAttemptFailed
                    && !marksAreLow) {
                continue;
            }

            // Get subject details
            Subject subject = backlog != null
                    ? backlog.getSubject()
                    : latestAttempt.getSubject();

            // Calculate highest marks
            Double highestMarks = attempts.isEmpty()
                    ? null
                    : attempts.stream()
                    .mapToDouble(ExamAttempt::getTotalMarks)
                    .max()
                    .orElse(0.0);
            // Find first attempt
            ExamAttempt firstAttempt = attempts.stream()
                    .min(Comparator.comparing(ExamAttempt::getAttemptNumber))
                    .orElse(null);

            // Calculate improvement
            double improvement = firstAttempt != null && latestAttempt != null
                    ? latestAttempt.getTotalMarks() - firstAttempt.getTotalMarks()
                    : 0.0;

            // Use the larger attempt count from exam records or backlog record
            int recordedAttempts = attempts.size();

            int backlogAttempts = backlog != null
                    && backlog.getTotalAttempts() != null
                    ? backlog.getTotalAttempts()
                    : 0;

            int totalAttempts = Math.max(recordedAttempts, backlogAttempts);

            weakSubjects.add(
                    WeakSubjectResponse.builder()
                            .subjectName(subject.getSubjectName())
                            .semester(subject.getSemester())
                            .attempts(totalAttempts)
                            .latestMarks(latestMarks)
                            .highestMarks(highestMarks)
                            .improvement(improvement)
                            .build()
            );
        }

        return weakSubjects;
    }
}
