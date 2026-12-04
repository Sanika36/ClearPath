
package com.clearpath.service;

import com.clearpath.dto.request.CreateExamAttemptRequest;
import com.clearpath.dto.response.ExamAttemptResponse;
import com.clearpath.entity.ExamAttempt;
import com.clearpath.entity.StudentAcademicProfile;
import com.clearpath.entity.Subject;
import com.clearpath.entity.User;
import com.clearpath.exception.AcademicProfileNotFoundException;
import com.clearpath.exception.SubjectNotFoundException;
import com.clearpath.repository.ExamAttemptRepository;
import com.clearpath.repository.StudentAcademicProfileRepository;
import com.clearpath.repository.SubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ExamAttemptService {

    private final ExamAttemptRepository examAttemptRepository;
    private final SubjectRepository subjectRepository;
    private final StudentAcademicProfileRepository studentAcademicProfileRepository;
    private final AcademicEvaluationService academicEvaluationService;
    private final BacklogService backlogService;

    // Create a new exam attempt
    public ExamAttemptResponse createExamAttempt(CreateExamAttemptRequest request) {

        User user = (User) SecurityContextHolder.getContext()
                .getAuthentication()
                .getPrincipal();

        StudentAcademicProfile profile = studentAcademicProfileRepository
                .findByUser(user)
                .orElseThrow(AcademicProfileNotFoundException::new);

        Subject subject = subjectRepository
                .findById(request.getSubjectId())
                .orElseThrow(SubjectNotFoundException::new);

        double totalMarks =
                academicEvaluationService.calculateTotalMarks(
                        request.getInternalMarks(),
                        request.getExternalMarks()
                );

        boolean passed =
                academicEvaluationService.hasPassed(totalMarks);

        ExamAttempt examAttempt = ExamAttempt.builder()
                .studentAcademicProfile(profile)
                .subject(subject)
                .attemptNumber(request.getAttemptNumber())
                .internalMarks(request.getInternalMarks())
                .externalMarks(request.getExternalMarks())
                .totalMarks(totalMarks)
                .passed(passed)
                .build();

        ExamAttempt savedAttempt = examAttemptRepository.save(examAttempt);

        backlogService.updateBacklogStatus(profile, subject, passed);

        return convertToResponse(savedAttempt);
    }

    // Get all exam attempts of the logged-in student
    @Transactional(readOnly = true)
    public List<ExamAttemptResponse> getStudentExamAttempts() {

        User user = (User) SecurityContextHolder.getContext()
                .getAuthentication()
                .getPrincipal();

        StudentAcademicProfile profile = studentAcademicProfileRepository
                .findByUser(user)
                .orElseThrow(AcademicProfileNotFoundException::new);

        List<ExamAttempt> examAttempts =
                examAttemptRepository.findByStudentAcademicProfile(profile);

        return examAttempts.stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Convert entity into response DTO
    private ExamAttemptResponse convertToResponse(ExamAttempt examAttempt) {

        return ExamAttemptResponse.builder()
                .id(examAttempt.getId())
                .subjectCode(examAttempt.getSubject().getSubjectCode())
                .attemptNumber(examAttempt.getAttemptNumber())
                .totalMarks(examAttempt.getTotalMarks())
                .passed(examAttempt.getPassed())
                .build();
    }
}
