import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useSignals } from "@/hooks/use-trades";
import { Radio } from "lucide-react";

export default function Signals() {
  const { data: signals = [], isLoading } = useSignals(50);
  const latest = signals[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Signals</h1>
          <p className="text-sm text-muted-foreground">AI-generated trading signals</p>
        </div>
        <Button className="glow-primary" disabled>
          Generate Signal (Backend)
        </Button>
      </div>

      {/* Latest Signal Hero */}
      {latest ? (
        <Card className="glass glow-primary">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Radio className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Latest Signal</p>
                <p className="text-3xl font-bold font-mono">{latest.pair}</p>
              </div>
              <Badge
                className={`ml-auto text-lg px-4 py-1 ${
                  latest.signal === "BUY"
                    ? "bg-profit/20 text-profit border-profit/30"
                    : latest.signal === "SELL"
                    ? "bg-loss/20 text-loss border-loss/30"
                    : "bg-warning/20 text-warning border-warning/30"
                }`}
                variant="outline"
              >
                {latest.signal}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Confidence</span>
                <span className="font-mono">{((latest.confidence ?? 0) * 100).toFixed(1)}%</span>
              </div>
              <Progress value={(latest.confidence ?? 0) * 100} className="h-2" />
            </div>
            <div className="mt-3 flex gap-4 text-sm">
              <span className="text-muted-foreground">Source: <span className="text-foreground">{latest.source}</span></span>
              <span className="text-muted-foreground">Price: <span className="font-mono text-foreground">${Number(latest.price ?? 0).toLocaleString()}</span></span>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="glass">
          <CardContent className="p-6 text-center text-muted-foreground">
            No signals generated yet
          </CardContent>
        </Card>
      )}

      {/* Signal History */}
      <Card className="glass">
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">Signal History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {signals.slice(1).map((s) => (
            <div key={s.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className={
                    s.signal === "BUY"
                      ? "text-profit border-profit/30"
                      : s.signal === "SELL"
                      ? "text-loss border-loss/30"
                      : "text-warning border-warning/30"
                  }
                >
                  {s.signal}
                </Badge>
                <span className="font-mono text-sm">{s.pair}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{((s.confidence ?? 0) * 100).toFixed(0)}%</span>
                <span className="font-mono">{new Date(s.generated_at).toLocaleString()}</span>
              </div>
            </div>
          ))}
          {signals.length <= 1 && !isLoading && (
            <p className="text-center text-muted-foreground text-sm py-4">No signal history</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
