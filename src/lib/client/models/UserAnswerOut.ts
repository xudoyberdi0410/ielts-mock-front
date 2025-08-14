/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Schema for user answer response
 */
export type UserAnswerOut = {
    /**
     * Unique identifier for this answer
     */
    answer_id: number;
    /**
     * ID of the session this answer belongs to
     */
    session_id: number;
    /**
     * ID of the question that was answered
     */
    question_id: number;
    /**
     * ID of the selected answer option
     */
    option_id: number;
    /**
     * Whether the selected answer is correct
     */
    is_correct: boolean;
};

