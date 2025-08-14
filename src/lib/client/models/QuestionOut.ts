/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AnswerOptionOut } from './AnswerOptionOut';
/**
 * Schema for question response with all answer options
 */
export type QuestionOut = {
    /**
     * Unique identifier for the question
     */
    question_id: number;
    /**
     * The question text
     */
    text: string;
    /**
     * List of answer options for this question
     */
    answer_options?: Array<AnswerOptionOut>;
};

