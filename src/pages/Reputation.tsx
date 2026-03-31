import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useReputationLogs } from "@/hooks/use-trades";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

export default function Reputation() {
  const { data: repLogs = [] } = useReputationLogs(20);
  const latest = repLogs[0];

  const score = latest?.score ?? 0;
  const chartData = repLogs
    .slice()
    .reverse()
    .map((r, i) => ({ name: i + 1, score: r.score }));

  const scoreColor = score >= 70 ? "text-profit" : score >= 40 ? "text-warning" : "text-loss";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reputation</h1>
        <p className="text-sm text-muted-foreground">Agent performance scoring</p>
      </div>

      {/* Score Gauge */}
      <Card className="glass">
        <CardContent className="p-8 text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Reputation Score</p>
          <p className={`text-7xl font-bold font-mono ${scoreColor}`}>{score}</p>
          <p className="text-muted-foreground mt-1">/ 100</p>
          <Badge variant="outline" className="mt-3">
            {latest?.status ?? "NO_DATA"}
          </Badge>
        </CardContent>
      </Card>

      {/* Breakdown */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Win Rate", value: `${latest?.win_rate ?? 0}%`, weight: "×0.4" },
          { label: "Drawdown", value: `${latest?.drawdown ?? 0}%`, weight: "×2.0" },
          { label: "Sharpe Ratio", value: latest?.sharpe_ratio ?? 0, weight: "×10" },
          { label: "Profit Factor", value: latest?.profit_factor ?? 0, weight: "" },
        ].map((m) => (
          <Card key={m.label} className="glass">
            <CardContent className="p-4 text-center">
              <p className="text-xs text-muted-foreground">{m.label}</p>
              <p className="text-xl font-bold font-mono mt-1">{m.value}</p>
              {m.weight && <p className="text-xs text-muted-foreground mt-1">Weight: {m.weight}</p>}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Historical Chart */}
      <Card className="glass">
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">Score History</CardTitle>
        </CardHeader>
        <CardContent>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(215, 15%, 50%)" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(215, 15%, 50%)" }} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(220, 18%, 10%)",
                    border: "1px solid hsl(220, 16%, 18%)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Line type="monotone" dataKey="score" stroke="hsl(217, 91%, 60%)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-muted-foreground text-sm">
              No reputation data yet
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
