/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DefaultService {
    /**
     * Proxy Request
     * Main proxy endpoint that routes requests to appropriate microservices
     *
     * Args:
     * service: The service to route to
     * path: The path within the service
     * request: The incoming request
     *
     * Returns:
     * Response from the microservice
     * @param service
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public static proxyRequestApiServicePathPatch(
        service: string,
        path: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/api/{service}/{path}',
            path: {
                'service': service,
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Proxy Request
     * Main proxy endpoint that routes requests to appropriate microservices
     *
     * Args:
     * service: The service to route to
     * path: The path within the service
     * request: The incoming request
     *
     * Returns:
     * Response from the microservice
     * @param service
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public static proxyRequestApiServicePathPatch1(
        service: string,
        path: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/{service}/{path}',
            path: {
                'service': service,
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Proxy Request
     * Main proxy endpoint that routes requests to appropriate microservices
     *
     * Args:
     * service: The service to route to
     * path: The path within the service
     * request: The incoming request
     *
     * Returns:
     * Response from the microservice
     * @param service
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public static proxyRequestApiServicePathPatch2(
        service: string,
        path: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'OPTIONS',
            url: '/api/{service}/{path}',
            path: {
                'service': service,
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Proxy Request
     * Main proxy endpoint that routes requests to appropriate microservices
     *
     * Args:
     * service: The service to route to
     * path: The path within the service
     * request: The incoming request
     *
     * Returns:
     * Response from the microservice
     * @param service
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public static proxyRequestApiServicePathPatch3(
        service: string,
        path: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/{service}/{path}',
            path: {
                'service': service,
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Proxy Request
     * Main proxy endpoint that routes requests to appropriate microservices
     *
     * Args:
     * service: The service to route to
     * path: The path within the service
     * request: The incoming request
     *
     * Returns:
     * Response from the microservice
     * @param service
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public static proxyRequestApiServicePathPatch4(
        service: string,
        path: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/{service}/{path}',
            path: {
                'service': service,
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Proxy Request
     * Main proxy endpoint that routes requests to appropriate microservices
     *
     * Args:
     * service: The service to route to
     * path: The path within the service
     * request: The incoming request
     *
     * Returns:
     * Response from the microservice
     * @param service
     * @param path
     * @returns any Successful Response
     * @throws ApiError
     */
    public static proxyRequestApiServicePathPatch5(
        service: string,
        path: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/{service}/{path}',
            path: {
                'service': service,
                'path': path,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * List available services
     * List all available services and their endpoints
     * @returns any Successful Response
     * @throws ApiError
     */
    public static listServicesApiServicesGet(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/services',
        });
    }
    /**
     * Get current user information
     * @param args
     * @param kwargs
     * @returns any Successful Response
     * @throws ApiError
     */
    public static wrapperApiMeGet(
        args: any,
        kwargs: any,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/me',
            query: {
                'args': args,
                'kwargs': kwargs,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
    /**
     * Check health of all services
     * @param args
     * @param kwargs
     * @returns any Successful Response
     * @throws ApiError
     */
    public static wrapperApiAdminServicesHealthGet(
        args: any,
        kwargs: any,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/admin/services/health',
            query: {
                'args': args,
                'kwargs': kwargs,
            },
            errors: {
                422: `Validation Error`,
            },
        });
    }
}
