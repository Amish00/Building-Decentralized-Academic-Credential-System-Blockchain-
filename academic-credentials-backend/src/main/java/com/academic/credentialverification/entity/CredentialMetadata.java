package com.academic.credentialverification.entity;

import jakarta.persistence.*;


@Entity
@Table(name = "credential_metadata")
public class CredentialMetadata {
    @Id
    private String credentialId;

    @Column(nullable = false)
    private String studentId;

    @Column(nullable = false)
    private String credentialType;

    @Column(nullable = false)
    private String institutionName;

    @Column(nullable = false)
    private String courseName;

    private String grade;
    private String additionalInfo;

    // Constructors
    public CredentialMetadata() {}

    public CredentialMetadata(String credentialId, String studentId, String credentialType,
                              String institutionName, String courseName, String grade, String additionalInfo) {
        this.credentialId = credentialId;
        this.studentId = studentId;
        this.credentialType = credentialType;
        this.institutionName = institutionName;
        this.courseName = courseName;
        this.grade = grade;
        this.additionalInfo = additionalInfo;
    }

    // Getters and Setters
    public String getCredentialId() { return credentialId; }
    public void setCredentialId(String credentialId) { this.credentialId = credentialId; }

    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }

    public String getCredentialType() { return credentialType; }
    public void setCredentialType(String credentialType) { this.credentialType = credentialType; }

    public String getInstitutionName() { return institutionName; }
    public void setInstitutionName(String institutionName) { this.institutionName = institutionName; }

    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }

    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }

    public String getAdditionalInfo() { return additionalInfo; }
    public void setAdditionalInfo(String additionalInfo) { this.additionalInfo = additionalInfo; }
}
