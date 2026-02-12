import { TrendingUp, TrendingDown, DollarSign, PiggyBank } from 'lucide-react';

export default function Dashboard() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-1">
                    Overview of your financial activity
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card">
                    <div className="card-body">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Income</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">
                                    $0.00
                                </p>
                                <p className="text-sm text-green-600 mt-1">This month</p>
                            </div>
                            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-body">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Expenses</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">
                                    $0.00
                                </p>
                                <p className="text-sm text-red-600 mt-1">This month</p>
                            </div>
                            <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                                <TrendingDown className="w-6 h-6 text-red-600" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-body">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Net Savings</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">
                                    $0.00
                                </p>
                                <p className="text-sm text-gray-600 mt-1">This month</p>
                            </div>
                            <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
                                <PiggyBank className="w-6 h-6 text-primary-600" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-body">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Budget Used</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">0%</p>
                                <p className="text-sm text-gray-600 mt-1">Of total budget</p>
                            </div>
                            <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center">
                                <DollarSign className="w-6 h-6 text-amber-600" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="card">
                <div className="card-body">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                        Recent Transactions
                    </h2>
                    <div className="text-center py-12">
                        <p className="text-gray-500">No transactions yet</p>
                        <p className="text-sm text-gray-400 mt-1">
                            Start by adding your first transaction
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
