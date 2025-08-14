/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Schema for updating a previously submitted answer
 */
export type UpdateAnswerIn = {
    /**
     * ID of the question to update the answer for
     */
    question_id: number;
    /**
     * ID of the new selected answer option
     */
    option_id: number;
};

