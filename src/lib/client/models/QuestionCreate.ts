/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AnswerOptionCreate } from './AnswerOptionCreate';
/**
 * Schema for creating a new question with answer options
 */
export type QuestionCreate = {
    /**
     * The question text
     */
    text: string;
    /**
     * List of answer options (must include at least one correct answer)
     */
    options: Array<AnswerOptionCreate>;
};

