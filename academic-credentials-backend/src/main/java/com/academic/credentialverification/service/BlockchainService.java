package com.academic.credentialverification.service;

import org.springframework.stereotype.Service;
import org.web3j.crypto.Hash;
import org.web3j.utils.Numeric;
import java.nio.charset.StandardCharsets;

@Service
public class BlockchainService {

    public String generateCredentialHash(String studentId, String credentialType,
                                         String institutionName, String courseName,
                                         String grade, String additionalInfo) {
        String data = studentId + credentialType + institutionName + courseName + grade + additionalInfo;
        byte[] hash = Hash.sha3(data.getBytes(StandardCharsets.UTF_8));
        return Numeric.toHexString(hash);
    }

    public String generateCredentialId(String studentId, String credentialType) {
        String uniqueString = studentId + credentialType + System.currentTimeMillis();
        byte[] hash = Hash.sha3(uniqueString.getBytes(StandardCharsets.UTF_8));
        return Numeric.toHexString(hash);
    }
}