export type BootErrorType =
    | 'INIT_DATA_MISSING'
    | 'AUTH_FAILED'
    | 'ME_FAILED'
    | 'ASSETS_FAILED'
    | 'NETWORK_ERROR'
    | 'UNKNOWN_ERROR'

export class BootError extends Error {
    type: BootErrorType

    constructor(type: BootErrorType, message?: string) {
        super(message)
        this.type = type
    }
}