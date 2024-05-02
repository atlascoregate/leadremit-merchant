export const apiEndpoints = {
    transaction: {
        GET_BALANCE: "/merchant/dashboard/balance",
        GET_TRANSACTIONS: "/merchant/dashboard/transactions",
        GET_SETTLEMENT_ACCOUNTS: "/merchant/settlements/accounts",
        ADD_SETTLEMENT_ACCOUNT: "/merchant/settlements/accounts/store",
        GET_SETTLEMENT_HISTORY: "/merchant/settlements/history",
    },
    bank: {
        GET_BANKS: "/utilities/banks",
        NAME_CHECK: "/utilities/verify-account"
    }
}