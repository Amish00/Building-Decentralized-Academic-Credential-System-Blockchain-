package com.academic.credentialverification.controller;

import com.academic.credentialverification.dto.CredentialRequest;
import com.academic.credentialverification.entity.CredentialMetadata;
import com.academic.credentialverification.repository.CredentialMetadataRepository;
import com.academic.credentialverification.service.BlockchainService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/credentials")
@CrossOrigin(origins = "http://localhost:3000")
public class CredentialController {

    private final CredentialMetadataRepository metadataRepository;
    private final BlockchainService blockchainService;

    public CredentialController(CredentialMetadataRepository metadataRepository,
                                BlockchainService blockchainService) {
        this.metadataRepository = metadataRepository;
        this.blockchainService = blockchainService;
    }

    @PostMapping("/issue")
    public ResponseEntity<?> issueCredential(@RequestBody CredentialRequest request) {
        try {
            // Generate credential ID and hash
            String credentialId = blockchainService.generateCredentialId(
                    request.getStudentId(), request.getCredentialType());

            String credentialHash = blockchainService.generateCredentialHash(
                    request.getStudentId(), request.getCredentialType(),
                    request.getInstitutionName(), request.getCourseName(),
                    request.getGrade(), request.getAdditionalInfo());

            // Save metadata to MySQL
            CredentialMetadata metadata = new CredentialMetadata(
                    credentialId, request.getStudentId(), request.getCredentialType(),
                    request.getInstitutionName(), request.getCourseName(),
                    request.getGrade(), request.getAdditionalInfo()
            );
            metadataRepository.save(metadata);

            return ResponseEntity.ok().body(
                    new IssueResponse(credentialId, "Credential issued successfully", credentialHash)
            );

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error issuing credential: " + e.getMessage());
        }
    }

    @GetMapping("/verify/{credentialId}")
    public ResponseEntity<?> verifyCredential(@PathVariable String credentialId) {
        try {
            Optional<CredentialMetadata> metadata = metadataRepository.findById(credentialId);
            if (metadata.isPresent()) {
                return ResponseEntity.ok(metadata.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error verifying credential: " + e.getMessage());
        }
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<CredentialMetadata>> getStudentCredentials(@PathVariable String studentId) {
        List<CredentialMetadata> credentials = metadataRepository.findByStudentId(studentId);
        return ResponseEntity.ok(credentials);
    }

    // Response class
    private static class IssueResponse {
        private String credentialId;
        private String message;
        private String credentialHash;

        public IssueResponse(String credentialId, String message, String credentialHash) {
            this.credentialId = credentialId;
            this.message = message;
            this.credentialHash = credentialHash;
        }

        public String getCredentialId() { return credentialId; }
        public String getMessage() { return message; }
        public String getCredentialHash() { return credentialHash; }
    }


}