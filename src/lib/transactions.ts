
export type Transaction = {
    id: string;
    icon: string;
    description: string;
    subDescription: string | null;
    amount: string;
    time: string;
    status: string;
    from: string;
    to: string;
    fee: string;
};

export const transactions: Transaction[] = [
    { id: 'TXN021', icon: 'SalaryReceived', description: 'Salary Received', subDescription: null, amount: '+ AED 1200.00', time: '22 Jul 2024', status: 'Completed', from: 'Your Employer', to: 'Main Account (**** 1234)', fee: 'AED 0.00' },
    { id: 'TXN022', icon: 'SubscriptionFee', description: 'Monthly Subscription Fee', subDescription: 'Plan 1', amount: '- AED 5.25', time: '22 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'eZeePay', fee: 'AED 0.00' },
    { id: 'TXN001', icon: 'SalaryReceived', description: 'Salary Received', subDescription: null, amount: '+ AED 1200.00', time: '01 Jul 2024', status: 'Completed', from: 'Employer', to: 'Main Account (**** 1234)', fee: 'AED 0.00' },
    { id: 'TXN002', icon: 'MTU', description: 'Etisalat Mobile Top-up', subDescription: null, amount: '- AED 99.00', time: '02 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: '+971 50 123 4567', fee: 'AED 1.00' },
    { id: 'TXN003', icon: 'P2PSend', description: 'Sent to Ahmed', subDescription: 'eZ to eZ', amount: '- AED 146.85', time: '03 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Ahmed (**** 5678)', fee: 'AED 1.05' },
    { id: 'TXN004', icon: 'OnlineTransaction', description: 'Amazon.ae Purchase', subDescription: null, amount: '- AED 350.00', time: '04 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Amazon.ae', fee: 'AED 0.00' },
    { id: 'TXN005', icon: 'P2PReceive', description: 'Received from Fatima', subDescription: 'eZ to eZ', amount: '+ AED 198.95', time: '05 Jul 2024', status: 'Completed', from: 'Fatima (**** 8765)', to: 'Main Account (**** 1234)', fee: 'AED 1.05' },
    { id: 'TXN006', icon: 'LocalTransfer', description: 'Local Transfer', subDescription: 'To Mohammed Tanveer', amount: '- AED 100.00', time: '06 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Mohammed Tanveer', fee: 'AED 10.00' },
    { id: 'TXN007', icon: 'SalaryAdvance', description: 'Salary Advance Taken', subDescription: null, amount: '+ AED 500.00', time: '07 Jul 2024', status: 'Completed', from: 'eZeePay Credit', to: 'Main Account (**** 1234)', fee: 'AED 50.00' },
    { id: 'TXN008', icon: 'CardTransaction', description: 'Carrefour Hypermarket', subDescription: null, amount: '- AED 275.50', time: '08 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Carrefour', fee: 'AED 0.00' },
    { id: 'TXN009', icon: 'ILOE', description: 'ILOE Insurance Purchase', subDescription: null, amount: '- AED 5.00', time: '09 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'ILOE Authority', fee: 'AED 0.00' },
    { id: 'TXN010', icon: 'DeclineFee', description: 'ATM Cash Withdrawal Decline Fee', subDescription: null, amount: '- AED 2.10', time: '10 Jul 2024', status: 'Failed', from: 'Main Account (**** 1234)', to: 'ATM Withdrawal', fee: 'AED 0.00' },
    { id: 'TXN011', icon: 'SubscriptionFee', description: 'Monthly Subscription Fee', subDescription: null, amount: '- AED 5.25', time: '11 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'eZeePay', fee: 'AED 0.00' },
    { id: 'TXN012', icon: 'P2PReceive', description: 'Received from Omar', subDescription: 'eZ to eZ', amount: '+ AED 48.95', time: '12 Jul 2024', status: 'Completed', from: 'Omar (**** 1122)', to: 'Main Account (**** 1234)', fee: 'AED 1.05' },
    { id: 'TXN013', icon: 'MTU', description: 'Du Mobile Top-up', subDescription: null, amount: '- AED 24.00', time: '13 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: '+971 55 987 6543', fee: 'AED 1.00' },
    { id: 'TXN014', icon: 'OnlineTransaction', description: 'Noon.com Purchase', subDescription: null, amount: '- AED 120.75', time: '14 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Noon.com', fee: 'AED 0.00' },
    { id: 'TXN015', icon: 'P2PSend', description: 'Sent to Aisha', subDescription: 'eZ to eZ', amount: '- AED 296.85', time: '16 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Aisha (**** 3344)', fee: 'AED 1.05' },
    { id: 'TXN016', icon: 'CardTransaction', description: 'Starbucks Coffee', subDescription: null, amount: '- AED 25.00', time: '17 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Starbucks', fee: 'AED 0.00' },
    { id: 'TXN017', icon: 'DeclineFee', description: 'ATM Cash Withdrawal Decline Fee', subDescription: null, amount: '- AED 2.10', time: '18 Jul 2024', status: 'Failed', from: 'Main Account (**** 1234)', to: 'ATM Withdrawal', fee: 'AED 0.00' },
    { id: 'TXN018', icon: 'P2PReceive', description: 'Received from Yusuf', subDescription: 'eZ to eZ', amount: '+ AED 98.95', time: '19 Jul 2024', status: 'Completed', from: 'Yusuf (**** 5566)', to: 'Main Account (**** 1234)', fee: 'AED 1.05' },
    { id: 'TXN019', icon: 'OnlineTransaction', description: 'Talabat Order', subDescription: null, amount: '- AED 85.00', time: '20 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Talabat', fee: 'AED 0.00' },
    { id: 'TXN020', icon: 'MoneyTransfer', description: 'Intl. Money Transfer', subDescription: 'To Mohammed Tanveer', amount: '- AED 1000.00', time: '15 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Mohammed Tanveer', fee: 'AED 15.00' },
];


