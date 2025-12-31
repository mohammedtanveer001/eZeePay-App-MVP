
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
    { id: '21', icon: 'SalaryReceived', description: 'Salary Received', subDescription: null, amount: '+ AED 1200.00', time: '22 Jul 2024', status: 'Completed', from: 'Your Employer', to: 'Main Account (**** 1234)', fee: 'AED 0.00' },
    { id: '22', icon: 'SubscriptionFee', description: 'Monthly Subscription Fee', subDescription: 'Plan 1', amount: '- AED 5.25', time: '22 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'eZeePay', fee: 'AED 0.00' },
    { id: '1', icon: 'SalaryReceived', description: 'Salary Received', subDescription: null, amount: '+ AED 1200.00', time: '01 Jul 2024', status: 'Completed', from: 'Employer', to: 'Main Account (**** 1234)', fee: 'AED 0.00' },
    { id: '2', icon: 'MTU', description: 'Etisalat Mobile Top-up', subDescription: null, amount: '- AED 100.00', time: '02 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: '+971 50 123 4567', fee: 'AED 1.00' },
    { id: '3', icon: 'P2PSend', description: 'Sent to Ahmed', subDescription: 'eZ to eZ', amount: '- AED 148.95', time: '03 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Ahmed (**** 5678)', fee: 'AED 1.05' },
    { id: '4', icon: 'OnlineTransaction', description: 'Amazon.ae Purchase', subDescription: null, amount: '- AED 350.00', time: '04 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Amazon.ae', fee: 'AED 0.00' },
    { id: '5', icon: 'P2PReceive', description: 'Received from Fatima', subDescription: 'eZ to eZ', amount: '+ AED 200.00', time: '05 Jul 2024', status: 'Completed', from: 'Fatima (**** 8765)', to: 'Main Account (**** 1234)', fee: 'AED 1.05' },
    { id: '6', icon: 'LocalTransfer', description: 'Local Transfer', subDescription: 'To Mohammed Tanveer', amount: '- AED 10.00', time: '06 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Mohammed Tanveer', fee: 'AED 10.00' },
    { id: '7', icon: 'SalaryAdvance', description: 'Salary Advance Taken', subDescription: null, amount: '+ AED 500.00', time: '07 Jul 2024', status: 'Completed', from: 'eZeePay Credit', to: 'Main Account (**** 1234)', fee: 'AED 50.00' },
    { id: '8', icon: 'CardTransaction', description: 'Carrefour Hypermarket', subDescription: null, amount: '- AED 275.50', time: '08 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Carrefour', fee: 'AED 0.00' },
    { id: '9', icon: 'ILOE', description: 'ILOE Insurance Purchase', subDescription: null, amount: '- AED 5.00', time: '09 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'ILOE Authority', fee: 'AED 0.00' },
    { id: '10', icon: 'DeclineFee', description: 'ATM Cash Withdrawal Decline Fee', subDescription: null, amount: '- AED 2.10', time: '10 Jul 2024', status: 'Failed', from: 'Main Account (**** 1234)', to: 'ATM Withdrawal', fee: 'AED 2.10' },
    { id: '11', icon: 'SubscriptionFee', description: 'Monthly Subscription Fee', subDescription: null, amount: '- AED 5.25', time: '11 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'eZeePay', fee: 'AED 0.00' },
    { id: '12', icon: 'P2PReceive', description: 'Received from Omar', subDescription: 'eZ to eZ', amount: '+ AED 50.00', time: '12 Jul 2024', status: 'Completed', from: 'Omar (**** 1122)', to: 'Main Account (**** 1234)', fee: 'AED 1.05' },
    { id: '13', icon: 'MTU', description: 'Du Mobile Top-up', subDescription: null, amount: '- AED 25.00', time: '13 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: '+971 55 987 6543', fee: 'AED 1.00' },
    { id: '14', icon: 'OnlineTransaction', description: 'Noon.com Purchase', subDescription: null, amount: '- AED 120.75', time: '14 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Noon.com', fee: 'AED 0.00' },
    { id: '15', icon: 'P2PSend', description: 'Sent to Aisha', subDescription: 'eZ to eZ', amount: '- AED 298.95', time: '16 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Aisha (**** 3344)', fee: 'AED 1.05' },
    { id: '16', icon: 'CardTransaction', description: 'Starbucks Coffee', subDescription: null, amount: '- AED 25.00', time: '17 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Starbucks', fee: 'AED 0.00' },
    { id: '17', icon: 'DeclineFee', description: 'ATM Cash Withdrawal Decline Fee', subDescription: null, amount: '- AED 2.10', time: '18 Jul 2024', status: 'Failed', from: 'Main Account (**** 1234)', to: 'ATM Withdrawal', fee: 'AED 2.10' },
    { id: '18', icon: 'P2PReceive', description: 'Received from Yusuf', subDescription: 'eZ to eZ', amount: '+ AED 100.00', time: '19 Jul 2024', status: 'Completed', from: 'Yusuf (**** 5566)', to: 'Main Account (**** 1234)', fee: 'AED 1.05' },
    { id: '19', icon: 'OnlineTransaction', description: 'Talabat Order', subDescription: null, amount: '- AED 85.00', time: '20 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Talabat', fee: 'AED 0.00' },
    { id: '20', icon: 'MoneyTransfer', description: 'International Transfer', subDescription: 'To Mohammed Tanveer', amount: '- AED 1000.00', time: '15 Jul 2024', status: 'Completed', from: 'Main Account (**** 1234)', to: 'Mohammed Tanveer', fee: 'AED 15.00' },
];
