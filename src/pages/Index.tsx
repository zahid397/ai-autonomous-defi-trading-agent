import { ArrowLeftRight, Radio, ShieldAlert, Trophy } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useTrades, useSignals, useReputationLogs } from "@/hooks/use-trades";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

export default function Dashboard() {
  const { data: trades = [] } = useTrades(20);
  const { data: signals = [] } = useSignals(1);
  const { data: repLogs = [] } = useReputationLogs(10);

  const latestSignal = signals[0];
  const latestRep = repLogs[0];

  const totalTrades = trades.length;
  const buyCount = trades.filter((t) => t.action === "BUY").length;
  const winRate = latestRep?.win_rate ?? 0;
  const repScore = latestRep?.score ?? 0;

  // Build P&L chart data from trades
  const chartData = trades
    .slice()
    .reverse()
    .map((t, i) => ({
      name: i + 1,
      pnl: ((t.entry_price ?? 0) * (t.size ?? 0) * (t.action === "BUY" ? 0.02 : -0.01)).toFixed(2),
    }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Strykr AI Agent Overview</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Trades"
          value={totalTrades}
          subtitle={`${buyCount} buys`}
          icon={ArrowLeftRight}
          trend="neutral"
        />
        <MetricCard
          title="Win Rate"
          value={`${winRate}%`}
          icon={Trophy}
          trend={winRate > 50 ? "up" : "down"}
        />
        <MetricCard
          title="Rep Score"
          value={repScore}
          subtitle="/ 100"
          icon={ShieldAlert}
          trend={repScore >= 70 ? "up" : repScore >= 40 ? "neutral" : "down"}
        />
        <MetricCard
          title="Latest Signal"
          value={latestSignal?.signal ?? "—"}
          subtitle={latestSignal?.pair ?? ""}
          icon={Radio}
          trend={latestSignal?.signal === "BUY" ? "up" : latestSignal?.signal === "SELL" ? "down" : "neutral"}
        />
      </div>

      {/* Chart & Recent Trades */}
      <div className="grid lg:grid-cols-5 gap-4">
        <Card className="glass lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">P&L Trend</CardTitle>
          </CardHeader>
          <CardContent>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={chartData}>
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(215, 15%, 50%)" }} />
                  <YAxis tick={{ fontSize: 10, fill: "hsl(215, 15%, 50%)" }} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(220, 18%, 10%)",
                      border: "1px solid hsl(220, 16%, 18%)",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                  <Line type="monotone" dataKey="pnl" stroke="hsl(142, 71%, 45%)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">
                No trade data yet
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="glass lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Recent Trades</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Pair</TableHead>
                  <TableHead className="text-xs">Action</TableHead>
                  <TableHead className="text-xs text-right">Size</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trades.slice(0, 5).map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-mono text-xs">{t.pair}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={t.action === "BUY" ? "text-profit border-profit/30" : "text-loss border-loss/30"}
                      >
                        {t.action}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs">{t.size}</TableCell>
                  </TableRow>
                ))}
                {trades.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground text-xs">
                      No trades yet
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
