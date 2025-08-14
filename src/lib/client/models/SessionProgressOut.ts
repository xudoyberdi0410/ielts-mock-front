/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Schema for session progress information
 */
export type SessionProgressOut = {
    /**
     * Unique identifier for the session
     */
    session_id: number;
    /**
     * Name of the test taker
     */
    user_name: string;
    /**
     * When the session was started
     */
    start_time: string;
    /**
     * Number of questions answered so far
     */
    answered_questions: number;
    /**
     * Total number of questions in the test
     */
    total_questions: number;
    /**
     * Number of questions remaining
     */
    remaining_questions: number;
    /**
     * Progress as a percentage (0-100)
     */
    progress_percentage: number;
    /**
     * Whether the session has been completed
     */
    is_completed: boolean;
    /**
     * Duration of the session so far in seconds
     */
    duration_so_far?: (number | null);
};

