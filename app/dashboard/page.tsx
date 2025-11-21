import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, TrendingUp, TrendingDown, Receipt } from 'lucide-react';

async function getDashboardData(userId: string) {
    const supabase = await createClient();

    // Get all expenses for the user
    const { data: expenses } = await supabase
        .from('expenses')
        .select('amount, date, category_id')
        .eq('user_id', userId);

    if (!expenses) return null;

    // Calculate total spending
    const totalSpending = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

    // Calculate this month's spending
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisMonthExpenses = expenses.filter(
        (exp) => new Date(exp.date) >= firstDayOfMonth
    );
    const thisMonthSpending = thisMonthExpenses.reduce(
        (sum, exp) => sum + Number(exp.amount),
        0
    );

    // Calculate last month's spending for comparison
    const firstDayOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastDayOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    const lastMonthExpenses = expenses.filter(
        (exp) => {
            const date = new Date(exp.date);
            return date >= firstDayOfLastMonth && date <= lastDayOfLastMonth;
        }
    );
    const lastMonthSpending = lastMonthExpenses.reduce(
        (sum, exp) => sum + Number(exp.amount),
        0
    );

    const percentageChange = lastMonthSpending > 0
        ? ((thisMonthSpending - lastMonthSpending) / lastMonthSpending) * 100
        : 0;

    return {
        totalSpending,
        thisMonthSpending,
        transactionCount: expenses.length,
        percentageChange,
    };
}

export default async function DashboardPage() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    const data = await getDashboardData(user.id);

    const stats = [
        {
            title: 'Total Spending',
            value: `$${data?.totalSpending.toFixed(2) || '0.00'}`,
            icon: DollarSign,
            description: 'All time',
        },
        {
            title: 'This Month',
            value: `$${data?.thisMonthSpending.toFixed(2) || '0.00'}`,
            icon: data && data.percentageChange >= 0 ? TrendingUp : TrendingDown,
            description: `${data?.percentageChange.toFixed(1) || '0'}% from last month`,
            trend: data && data.percentageChange >= 0 ? 'up' : 'down',
        },
        {
            title: 'Transactions',
            value: data?.transactionCount || 0,
            icon: Receipt,
            description: 'Total recorded',
        },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Dashboard</h1>
                <p className="text-slate-400 mt-1">Welcome back! Here&apos;s your financial overview.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-3">
                {stats.map((stat) => (
                    <Card key={stat.title} className="bg-slate-900/50 border-slate-700 backdrop-blur">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-slate-400">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-slate-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white">{stat.value}</div>
                            <p className={`text-xs mt-1 ${stat.trend === 'up'
                                    ? 'text-red-400'
                                    : stat.trend === 'down'
                                        ? 'text-green-400'
                                        : 'text-slate-400'
                                }`}>
                                {stat.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Quick Actions */}
            <Card className="bg-slate-900/50 border-slate-700 backdrop-blur">
                <CardHeader>
                    <CardTitle className="text-white">Quick Start</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="rounded-lg border border-slate-700 bg-slate-800/30 p-4">
                        <h3 className="font-semibold text-white mb-2">Get Started with FinTrack</h3>
                        <ol className="list-decimal list-inside space-y-2 text-slate-300 text-sm">
                            <li>Set up your Supabase project and add credentials to .env.local</li>
                            <li>Run the database schema in your Supabase SQL editor</li>
                            <li>Create your first category in the Categories section</li>
                            <li>Start tracking expenses in the Expenses section</li>
                        </ol>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
