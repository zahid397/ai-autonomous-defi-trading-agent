import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useTrades } from "@/hooks/use-trades";
import { ShieldAlert, AlertTriangle, CheckCircle } from "lucide-react";

const MAX_EXPOSURE = 50;
const MAX_TRADES = 8;
const MAX_POSITION = 10;

export default function Risk() {
  const { data: trades = [] } = useTrades(100);

  const executedTrades = trades.filter((t) => t.status === "EXECUTED");
  const exposure = executedTrades.reduce((sum, t) => sum + Number(t.size ?? 0), 0);
  const recentCount = executedTrades.slice(0, 10).length;

  const overtrading = recentCount >= MAX_TRADES;
  const highExposure = exposure > MAX_EXPOSURE;
  const riskLevel = exposure > 50 ? "HIGH" : exposure > 25 ? "MEDIUM" : "LOW";
  const blocked = overtrading || highExposure;
  const maxPosition = Math.max(0, MAX_POSITION - exposure / 10).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Risk Monitor</h1>
        <p className="text-sm text-muted-foreground">Real-time risk assessment</p>
      </div>

      {/* Risk Status Banner */}
      <Card className={`glass ${blocked ? "glow-loss border-loss/30" : "glow-profit border-profit/30"}`}>
        <CardContent className="p-6 flex items-center gap-4">
          {blocked ? (
            <AlertTriangle className="h-8 w-8 text-loss" />
          ) : (
            <CheckCircle className="h-8 w-8 text-profit" />
          )}
          <div>
            <p className="text-lg font-bold">{blocked ? "TRADING BLOCKED" : "TRADING ACTIVE"}</p>
            <p className="text-sm text-muted-foreground">
              {blocked
                ? overtrading
                  ? "Overtrading limit reached"
                  : "Maximum exposure exceeded"
                : "Risk parameters within safe limits"}
            </p>
          </div>
          <Badge
            className={`ml-auto text-sm px-3 py-1 ${
              riskLevel === "HIGH"
                ? "bg-loss/20 text-loss"
                : riskLevel === "MEDIUM"
                ? "bg-warning/20 text-warning"
                : "bg-profit/20 text-profit"
            }`}
            variant="outline"
          >
            {riskLevel}
          </Badge>
        </CardContent>
      </Card>

      {/* Risk Metrics */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="glass">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Exposure</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-2xl font-bold font-mono">{exposure.toFixed(1)}</span>
              <span className="text-muted-foreground text-sm">/ {MAX_EXPOSURE}</span>
            </div>
            <Progress value={Math.min((exposure / MAX_EXPOSURE) * 100, 100)} className="h-3" />
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Active Positions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-2xl font-bold font-mono">{recentCount}</span>
              <span className="text-muted-foreground text-sm">/ {MAX_TRADES}</span>
            </div>
            <Progress value={Math.min((recentCount / MAX_TRADES) * 100, 100)} className="h-3" />
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Max Position Size</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold font-mono">{maxPosition}</span>
            <span className="text-muted-foreground text-sm ml-1">units</span>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Risk Limits</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Exposure</span>
              <span className="font-mono">{MAX_EXPOSURE}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Trades/Minute</span>
              <span className="font-mono">{MAX_TRADES}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Position</span>
              <span className="font-mono">{MAX_POSITION}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
