/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AnswerOptionCreate } from '../models/AnswerOptionCreate';
import type { AnswerOptionOut } from '../models/AnswerOptionOut';
import type { AnswerOptionUpdate } from '../models/AnswerOptionUpdate';
import type { QuestionCreate } from '../models/QuestionCreate';
import type { QuestionOut } from '../models/QuestionOut';
import type { QuestionUpdate } from '../models/QuestionUpdate';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class QuestionsService {
    /**
     * Create Question
     * Create a new question with answer options
     *
     * Creates a new IELTS test question with multiple choice answers.
     * Each question must contain at least one correct answer.
     *
     * - **text**: The question text (required, minimum 1 character)
     * - **options**: List of answer options (required, must include at least one correct answer)
     *
     * Returns the created question with all answer options and their IDs.
     * @param requestBody
     * @returns QuestionOut Successful Response
     * @throws ApiError
     */
    public static createQuestionQuestionsPost(
        requestBody: QuestionCreate,
    ): CancelablePromise<QuestionOut> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/questions/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * List Questions
     * Get a list of all questions
     *
     * Returns a paginated list of questions with their answer options.
     * Use limit and offset parameters for pagination.
     *
     * - **limit**: Maximum number of questions to return (1-100, optional)
     * - **offset**: Number of questions to skip (0 or greater, optional)
     *
     * Returns a list of questions, each with their answer options.
     * @param limit Maximum number of questions to return (1-100)
     * @param offset Number of questions to skip for pagination
     * @returns QuestionOut Successful Response
     * @throws ApiError
     */
    public static listQuestionsQuestionsGet(
        limit?: (number | null),
        offset?: (number | null),
    ): CancelablePromise<Array<QuestionOut>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/questions/',
            query: {
                'limit': limit,
                'offset': offset,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Question
     * Get a specific question by ID
     *
     * Returns detailed information about a question including all answer options.
     *
     * - **question_id**: The unique identifier of the question
     *
     * Returns the question with all its answer options.
     * @param questionId
     * @returns QuestionOut Successful Response
     * @throws ApiError
     */
    public static getQuestionQuestionsQuestionIdGet(
        questionId: number,
    ): CancelablePromise<QuestionOut> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/questions/{question_id}',
            path: {
                'question_id': questionId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Question
     * Update an existing question
     *
     * Updates the text of an existing question. To modify answer options,
     * use the separate answer option endpoints.
     *
     * - **question_id**: The unique identifier of the question to update
     * - **text**: New question text (optional)
     *
     * Returns the updated question with all its answer options.
     * @param questionId
     * @param requestBody
     * @returns QuestionOut Successful Response
     * @throws ApiError
     */
    public static updateQuestionQuestionsQuestionIdPatch(
        questionId: number,
        requestBody: QuestionUpdate,
    ): CancelablePromise<QuestionOut> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/questions/{question_id}',
            path: {
                'question_id': questionId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Delete Question
     * Delete a question
     *
     * Permanently deletes a question and all its answer options.
     * This action cannot be undone.
     *
     * - **question_id**: The unique identifier of the question to delete
     *
     * Returns no content on successful deletion.
     * @param questionId
     * @returns void
     * @throws ApiError
     */
    public static deleteQuestionQuestionsQuestionIdDelete(
        questionId: number,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/questions/{question_id}',
            path: {
                'question_id': questionId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Add Option
     * Add a new answer option to an existing question
     *
     * Adds a new answer option to the specified question.
     *
     * - **question_id**: The ID of the question to add the option to
     * - **text**: The text of the answer option
     * - **is_correct**: Whether this option is the correct answer (default: false)
     *
     * Returns the created answer option with its assigned ID.
     * @param questionId
     * @param requestBody
     * @returns AnswerOptionOut Successful Response
     * @throws ApiError
     */
    public static addOptionQuestionsQuestionIdOptionsPost(
        questionId: number,
        requestBody: AnswerOptionCreate,
    ): CancelablePromise<AnswerOptionOut> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/questions/{question_id}/options',
            path: {
                'question_id': questionId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Option
     * Update an existing answer option
     *
     * Updates the text and/or correctness of an existing answer option.
     *
     * - **option_id**: The unique identifier of the answer option to update
     * - **text**: New text for the answer option (optional)
     * - **is_correct**: Whether this option should be marked as correct (optional)
     *
     * Returns the updated answer option.
     * @param optionId
     * @param requestBody
     * @returns AnswerOptionOut Successful Response
     * @throws ApiError
     */
    public static updateOptionQuestionsOptionsOptionIdPatch(
        optionId: number,
        requestBody: AnswerOptionUpdate,
    ): CancelablePromise<AnswerOptionOut> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/questions/options/{option_id}',
            path: {
                'option_id': optionId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Delete Option
     * Delete an answer option
     *
     * Permanently deletes an answer option from a question.
     * This action cannot be undone.
     *
     * - **option_id**: The unique identifier of the answer option to delete
     *
     * Returns no content on successful deletion.
     * @param optionId
     * @returns void
     * @throws ApiError
     */
    public static deleteOptionQuestionsOptionsOptionIdDelete(
        optionId: number,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/questions/options/{option_id}',
            path: {
                'option_id': optionId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
