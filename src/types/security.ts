export interface ApiSuccessResponse<T> {
  readonly success: true;
  readonly data: T;
  readonly message?: string;
  readonly meta?: {
    readonly total?: number;
    readonly page?: number;
    readonly limit?: number;
    readonly timestamp: string;
  };
}

export interface ApiErrorResponse {
  readonly success: false;
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly details?: readonly string[];
  };
  readonly timestamp: string;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface SecurityAuditEntry {
  readonly id: string;
  readonly timestamp: string;
  readonly action: string;
  readonly ipAddress: string;
  readonly outcome: "ALLOW" | "BLOCKED_RATE_LIMIT" | "BLOCKED_MALICIOUS_INPUT" | "UNAUTHORIZED";
  readonly targetResource?: string;
}
