/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Schema for submitting an answer to a question
 */
export type SubmitAnswerIn = {
    /**
     * ID of the question being answered
     */
    question_id: number;
    /**
     * ID of the selected answer option
     */
    option_id: number;
};

