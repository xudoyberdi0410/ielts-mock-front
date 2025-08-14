/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class HealthService {
    /**
     * Health
     * Health Check Endpoint
     *
     * Returns the current status of the API and database connection.
     * Used for monitoring and health checks in production environments.
     *
     * Returns:
     * dict: API status and database connectivity information
     *
     * Raises:
     * 503: Service unavailable if there are system issues
     * @returns any Successful Response
     * @throws ApiError
     */
    public static healthHealthGet(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/health',
        });
    }
}
