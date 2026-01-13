/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AdministrationService {
    /**
     * Get Prometheus metrics
     * Get Prometheus metrics for the API Gateway
     * Requires admin role
     * @returns any Successful Response
     * @throws ApiError
     */
    public static metricsApiAdminMetricsGet(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/metrics',
        });
    }
    /**
     * Clear all cache
     * Clear all cache entries
     * Requires admin role
     * @returns any Successful Response
     * @throws ApiError
     */
    public static clearCacheApiAdminCacheClearPost(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/admin/cache/clear',
        });
    }
    /**
     * Clear service cache
     * Clear cache entries for a specific service
     * Requires admin role
     * @param service
     * @returns any Successful Response
     * @throws ApiError
     */
    public static clearServiceCacheEndpointApiAdminCacheClearServicePost(
        service: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/admin/cache/clear/{service}',
            path: {
                'service': service,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Get gateway configuration
     * Get the current gateway configuration
     * Requires admin role
     * @returns any Successful Response
     * @throws ApiError
     */
    public static getConfigApiAdminConfigGet(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/config',
        });
    }
    /**
     * List all API routes
     * List all registered API routes
     * Requires admin role
     * @returns any Successful Response
     * @throws ApiError
     */
    public static listRoutesApiAdminRoutesGet(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/routes',
        });
    }
}
