package com.boardingfinder.api.exception;

import java.time.Instant;
import java.util.Map;

public record ApiError(
        int status,
        String error,
        String message,
        String path,
        Map<String, String> fieldErrors,
        Instant timestamp
) {
    public static ApiError of(int status, String error, String message, String path) {
        return new ApiError(status, error, message, path, Map.of(), Instant.now());
    }

    public static ApiError withFieldErrors(
            int status, String error, String message, String path, Map<String, String> fieldErrors) {
        return new ApiError(status, error, message, path, fieldErrors, Instant.now());
    }
}
