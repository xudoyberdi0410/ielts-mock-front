/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SessionProgressOut } from '../models/SessionProgressOut';
import type { SessionResultsOut } from '../models/SessionResultsOut';
import type { SubmitAnswerIn } from '../models/SubmitAnswerIn';
import type { UpdateAnswerIn } from '../models/UpdateAnswerIn';
import type { UserAnswerOut } from '../models/UserAnswerOut';
import type { UserSessionCreate } from '../models/UserSessionCreate';
import type { UserSessionOut } from '../models/UserSessionOut';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SessionsService {
    /**
     * List Finished Sessions
     * Get all finished sessions
     *
     * Returns a list of all sessions that have been completed (have end_time).
     * @returns UserSessionOut Successful Response
     * @throws ApiError
     */
    public static listFinishedSessionsSessionsGet(): CancelablePromise<Array<UserSessionOut>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sessions/',
        });
    }
    /**
     * Start Session
     * Start a new test session
     *
     * Creates a new test session for a user. The session will be active
     * until it's explicitly finished or deleted.
     *
     * - **full_name**: The full name of the test taker
     *
     * Returns the created session with start time and session ID.
     * @param requestBody
     * @returns UserSessionOut Successful Response
     * @throws ApiError
     */
    public static startSessionSessionsPost(
        requestBody: UserSessionCreate,
    ): CancelablePromise<UserSessionOut> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/sessions/',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Session
     * Get session information
     *
     * Returns detailed information about a specific test session.
     *
     * - **session_id**: The unique identifier of the session
     *
     * Returns session details including timing, score (if completed), and duration.
     * @param sessionId
     * @returns UserSessionOut Successful Response
     * @throws ApiError
     */
    public static getSessionSessionsSessionIdGet(
        sessionId: number,
    ): CancelablePromise<UserSessionOut> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sessions/{session_id}',
            path: {
                'session_id': sessionId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Delete Session
     * Delete a test session
     *
     * Permanently deletes a test session and all associated answers.
     * This action cannot be undone.
     *
     * - **session_id**: The ID of the session to delete
     *
     * Returns no content on successful deletion.
     * @param sessionId
     * @returns void
     * @throws ApiError
     */
    public static deleteSessionSessionsSessionIdDelete(
        sessionId: number,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/sessions/{session_id}',
            path: {
                'session_id': sessionId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Submit Answer
     * Submit an answer to a question
     *
     * Records the user's answer for a specific question in the test session.
     * The system will automatically determine if the answer is correct.
     *
     * - **session_id**: The ID of the active test session
     * - **question_id**: The ID of the question being answered
     * - **option_id**: The ID of the selected answer option
     *
     * Returns the submitted answer with correctness information.
     * @param sessionId
     * @param requestBody
     * @returns UserAnswerOut Successful Response
     * @throws ApiError
     */
    public static submitAnswerSessionsSessionIdAnswersPost(
        sessionId: number,
        requestBody: SubmitAnswerIn,
    ): CancelablePromise<UserAnswerOut> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/sessions/{session_id}/answers',
            path: {
                'session_id': sessionId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Update Answer
     * Update a previously submitted answer
     *
     * Allows changing the answer for a question that was previously answered.
     * This is useful when users want to review and modify their responses.
     *
     * - **session_id**: The ID of the active test session
     * - **question_id**: The ID of the question to update the answer for
     * - **option_id**: The ID of the new selected answer option
     *
     * Returns the updated answer with new correctness information.
     * @param sessionId
     * @param requestBody
     * @returns UserAnswerOut Successful Response
     * @throws ApiError
     */
    public static updateAnswerSessionsSessionIdAnswersPatch(
        sessionId: number,
        requestBody: UpdateAnswerIn,
    ): CancelablePromise<UserAnswerOut> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/sessions/{session_id}/answers',
            path: {
                'session_id': sessionId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Finish Session
     * Finish a test session
     *
     * Marks the test session as completed, calculates the final score,
     * and records the end time. Once finished, no more answers can be submitted.
     *
     * - **session_id**: The ID of the session to finish
     *
     * Returns the completed session with final score and duration.
     * @param sessionId
     * @returns UserSessionOut Successful Response
     * @throws ApiError
     */
    public static finishSessionSessionsSessionIdFinishPost(
        sessionId: number,
    ): CancelablePromise<UserSessionOut> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/sessions/{session_id}/finish',
            path: {
                'session_id': sessionId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Progress
     * Get session progress information
     *
     * Returns detailed progress information for an ongoing or completed test session.
     *
     * - **session_id**: The ID of the session to check progress for
     * - **total_questions**: Total number of questions in the test (required for percentage calculation)
     *
     * Returns progress metrics including answered questions, percentage complete, and duration.
     * @param sessionId
     * @param totalQuestions Total number of questions in the test
     * @returns SessionProgressOut Successful Response
     * @throws ApiError
     */
    public static getProgressSessionsSessionIdProgressGet(
        sessionId: number,
        totalQuestions: number,
    ): CancelablePromise<SessionProgressOut> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sessions/{session_id}/progress',
            path: {
                'session_id': sessionId,
            },
            query: {
                'total_questions': totalQuestions,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get Results
     * Get detailed session results
     *
     * Returns comprehensive results and analytics for a test session,
     * including detailed breakdown of all answers.
     *
     * - **session_id**: The ID of the session to get results for
     *
     * Returns detailed results including scores, timing, and answer breakdown.
     * @param sessionId
     * @returns SessionResultsOut Successful Response
     * @throws ApiError
     */
    public static getResultsSessionsSessionIdResultsGet(
        sessionId: number,
    ): CancelablePromise<SessionResultsOut> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sessions/{session_id}/results',
            path: {
                'session_id': sessionId,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
