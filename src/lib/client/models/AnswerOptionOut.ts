/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Schema for answer option response
 */
export type AnswerOptionOut = {
    /**
     * Unique identifier for the answer option
     */
    option_id: number;
    /**
     * ID of the question this option belongs to
     */
    question_id: number;
    /**
     * The text of the answer option
     */
    text: string;
    /**
     * Whether this option is correct
     */
    is_correct: boolean;
};

