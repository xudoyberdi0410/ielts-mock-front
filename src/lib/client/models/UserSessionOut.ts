/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Schema for test session response
 */
export type UserSessionOut = {
    /**
     * Unique identifier for the session
     */
    session_id: number;
    /**
     * Full name of the test taker
     */
    full_name: string;
    /**
     * When the session was started
     */
    start_time: string;
    /**
     * When the session was completed (null if ongoing)
     */
    end_time?: (string | null);
    /**
     * Final score (null if session not completed)
     */
    score?: (number | null);
    /**
     * Total duration in seconds (null if ongoing)
     */
    duration_seconds?: (number | null);
};

