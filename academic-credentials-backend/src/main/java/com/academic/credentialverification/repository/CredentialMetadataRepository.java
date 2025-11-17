package com.academic.credentialverification.repository;

import com.academic.credentialverification.entity.CredentialMetadata;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CredentialMetadataRepository extends JpaRepository<CredentialMetadata, String> {
    List<CredentialMetadata> findByStudentId(String studentId);
}