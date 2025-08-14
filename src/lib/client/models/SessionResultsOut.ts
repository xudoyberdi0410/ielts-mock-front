/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Schema for detailed session results
 */
export type SessionResultsOut = {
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
     * When the session was completed
     */
    end_time?: (string | null);
    /**
     * Total duration in seconds
     */
    duration_seconds?: (number | null);
    /**
     * Total number of questions in the test
     */
    total_questions: number;
    /**
     * Number of questions answered correctly
     */
    correct_answers: number;
    /**
     * Number of questions answered incorrectly
     */
    incorrect_answers: number;
    /**
     * Final score
     */
    score: number;
    /**
     * Score as a percentage
     */
    score_percentage: number;
    /**
     * Detailed breakdown of all answers
     */
    answers: Array<Record<string, any>>;
    /**
     * Whether the session has been completed
     */
    is_completed: boolean;
};

