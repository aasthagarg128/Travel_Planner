import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCurrency } from '@/hooks/useCurrency';
import { expensesService } from '@/services/expensesService';
import { tripsService } from '@/services/tripsService';

const COLORS = ['#2563eb', '#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#a855f7'];

export function ExpenseTracker() {
  const queryClient = useQueryClient();
  const { format } = useCurrency();
  const { data: trips } = useQuery({ queryKey: ['trips'], queryFn: tripsService.list });
  const [tripId, setTripId] = useState<string>('');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');

  const activeTripId = tripId || trips?.[0]?.id || '';

  const { data: summary } = useQuery({
    queryKey: ['expenses-summary', activeTripId],
    queryFn: () => expensesService.summary(activeTripId),
    enabled: Boolean(activeTripId),
  });

  const addExpense = async () => {
    if (!activeTripId || !category || !amount) return;
    await expensesService.create(activeTripId, { category, amount: Number(amount) });
    setCategory('');
    setAmount('');
    queryClient.invalidateQueries({ queryKey: ['expenses-summary', activeTripId] });
  };

  const chartData = summary
    ? Object.entries(summary.byCategory).map(([name, value]) => ({ name, value }))
    : [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Expense tracker</h1>
        {trips && trips.length > 0 && (
          <select
            className="rounded-md border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
            value={activeTripId}
            onChange={(e) => setTripId(e.target.value)}
          >
            {trips.map((t) => (
              <option key={t.id} value={t.id}>
                {t.destination}
              </option>
            ))}
          </select>
        )}
      </div>

      {!activeTripId ? (
        <p className="text-sm text-muted-foreground">Create a trip first to track expenses.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Budget overview</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 text-sm">
              <p>Budget: {format(summary?.budget ?? 0)}</p>
              <p>Spent: {format(summary?.spent ?? 0)}</p>
              <p>Remaining: {format(summary?.remaining ?? 0)}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Category breakdown</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={80} label>
                      {chartData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => format(value)} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-sm text-muted-foreground">No expenses logged yet.</p>
              )}
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Add expense</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-end gap-3">
              <Input placeholder="Category (food, transport…)" value={category} onChange={(e) => setCategory(e.target.value)} className="w-56" />
              <Input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-32" />
              <Button onClick={addExpense}>Add</Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
