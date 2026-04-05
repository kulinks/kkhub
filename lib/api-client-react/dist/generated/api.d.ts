import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";
import type { AppendRowRequest, AppendRowResponse, ErrorResponse, GetSheetHeadersParams, HealthStatus, PassportData, ScanPassportBody, SheetHeadersResponse, SheetListResponse, SheetTabsResponse, SheetsStatusResponse } from "./api.schemas";
import { customFetch } from "../custom-fetch";
import type { ErrorType, BodyType } from "../custom-fetch";
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
/**
 * Returns server health status
 * @summary Health check
 */
export declare const getHealthCheckUrl: () => string;
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * Upload a passport image and extract data fields using AI OCR
 * @summary Scan passport image
 */
export declare const getScanPassportUrl: () => string;
export declare const scanPassport: (scanPassportBody: ScanPassportBody, options?: RequestInit) => Promise<PassportData>;
export declare const getScanPassportMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof scanPassport>>, TError, {
        data: BodyType<ScanPassportBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof scanPassport>>, TError, {
    data: BodyType<ScanPassportBody>;
}, TContext>;
export type ScanPassportMutationResult = NonNullable<Awaited<ReturnType<typeof scanPassport>>>;
export type ScanPassportMutationBody = BodyType<ScanPassportBody>;
export type ScanPassportMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Scan passport image
 */
export declare const useScanPassport: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof scanPassport>>, TError, {
        data: BodyType<ScanPassportBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof scanPassport>>, TError, {
    data: BodyType<ScanPassportBody>;
}, TContext>;
/**
 * List available Google Sheets for the connected account
 * @summary List Google Sheets
 */
export declare const getListSheetsUrl: () => string;
export declare const listSheets: (options?: RequestInit) => Promise<SheetListResponse>;
export declare const getListSheetsQueryKey: () => readonly ["/api/sheets/list"];
export declare const getListSheetsQueryOptions: <TData = Awaited<ReturnType<typeof listSheets>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSheets>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listSheets>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListSheetsQueryResult = NonNullable<Awaited<ReturnType<typeof listSheets>>>;
export type ListSheetsQueryError = ErrorType<ErrorResponse>;
/**
 * @summary List Google Sheets
 */
export declare function useListSheets<TData = Awaited<ReturnType<typeof listSheets>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSheets>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * Get all tabs/worksheets in a spreadsheet
 * @summary Get sheet tabs
 */
export declare const getGetSheetTabsUrl: (spreadsheetId: string) => string;
export declare const getSheetTabs: (spreadsheetId: string, options?: RequestInit) => Promise<SheetTabsResponse>;
export declare const getGetSheetTabsQueryKey: (spreadsheetId: string) => readonly [`/api/sheets/${string}/tabs`];
export declare const getGetSheetTabsQueryOptions: <TData = Awaited<ReturnType<typeof getSheetTabs>>, TError = ErrorType<ErrorResponse>>(spreadsheetId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSheetTabs>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getSheetTabs>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSheetTabsQueryResult = NonNullable<Awaited<ReturnType<typeof getSheetTabs>>>;
export type GetSheetTabsQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get sheet tabs
 */
export declare function useGetSheetTabs<TData = Awaited<ReturnType<typeof getSheetTabs>>, TError = ErrorType<ErrorResponse>>(spreadsheetId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSheetTabs>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * Get column headers from the first row of a sheet
 * @summary Get sheet headers
 */
export declare const getGetSheetHeadersUrl: (spreadsheetId: string, params?: GetSheetHeadersParams) => string;
export declare const getSheetHeaders: (spreadsheetId: string, params?: GetSheetHeadersParams, options?: RequestInit) => Promise<SheetHeadersResponse>;
export declare const getGetSheetHeadersQueryKey: (spreadsheetId: string, params?: GetSheetHeadersParams) => readonly [`/api/sheets/${string}/headers`, ...GetSheetHeadersParams[]];
export declare const getGetSheetHeadersQueryOptions: <TData = Awaited<ReturnType<typeof getSheetHeaders>>, TError = ErrorType<ErrorResponse>>(spreadsheetId: string, params?: GetSheetHeadersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSheetHeaders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getSheetHeaders>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSheetHeadersQueryResult = NonNullable<Awaited<ReturnType<typeof getSheetHeaders>>>;
export type GetSheetHeadersQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get sheet headers
 */
export declare function useGetSheetHeaders<TData = Awaited<ReturnType<typeof getSheetHeaders>>, TError = ErrorType<ErrorResponse>>(spreadsheetId: string, params?: GetSheetHeadersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSheetHeaders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * Append passenger data to a Google Sheet
 * @summary Append row to sheet
 */
export declare const getAppendToSheetUrl: (spreadsheetId: string) => string;
export declare const appendToSheet: (spreadsheetId: string, appendRowRequest: AppendRowRequest, options?: RequestInit) => Promise<AppendRowResponse>;
export declare const getAppendToSheetMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof appendToSheet>>, TError, {
        spreadsheetId: string;
        data: BodyType<AppendRowRequest>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof appendToSheet>>, TError, {
    spreadsheetId: string;
    data: BodyType<AppendRowRequest>;
}, TContext>;
export type AppendToSheetMutationResult = NonNullable<Awaited<ReturnType<typeof appendToSheet>>>;
export type AppendToSheetMutationBody = BodyType<AppendRowRequest>;
export type AppendToSheetMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Append row to sheet
 */
export declare const useAppendToSheet: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof appendToSheet>>, TError, {
        spreadsheetId: string;
        data: BodyType<AppendRowRequest>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof appendToSheet>>, TError, {
    spreadsheetId: string;
    data: BodyType<AppendRowRequest>;
}, TContext>;
/**
 * Check if Google Sheets is connected
 * @summary Get Google Sheets connection status
 */
export declare const getGetSheetsStatusUrl: () => string;
export declare const getSheetsStatus: (options?: RequestInit) => Promise<SheetsStatusResponse>;
export declare const getGetSheetsStatusQueryKey: () => readonly ["/api/sheets/status"];
export declare const getGetSheetsStatusQueryOptions: <TData = Awaited<ReturnType<typeof getSheetsStatus>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSheetsStatus>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getSheetsStatus>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSheetsStatusQueryResult = NonNullable<Awaited<ReturnType<typeof getSheetsStatus>>>;
export type GetSheetsStatusQueryError = ErrorType<unknown>;
/**
 * @summary Get Google Sheets connection status
 */
export declare function useGetSheetsStatus<TData = Awaited<ReturnType<typeof getSheetsStatus>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSheetsStatus>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map