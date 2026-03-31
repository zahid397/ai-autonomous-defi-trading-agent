import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTrades } from "@/hooks/use-trades";

export default function Trades() {
  const { data: trades = [], isLoading } = useTrades(100);
  const [filterPair, setFilterPair] = useState<string>("all");
  const [filterAction, setFilterAction] = useState<string>("all");
  const [selectedTrade, setSelectedTrade] = useState<typeof trades[0] | null>(null);

  const pairs = [...new Set(trades.map((t) => t.pair))];

  const filtered = trades.filter((t) => {
    if (filterPair !== "all" && t.pair !== filterPair) return false;
    if (filterAction !== "all" && t.action !== filterAction) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Trades</h1>
          <p className="text-sm text-muted-foreground">Full trade history & execution</p>
        </div>
        <Button className="glow-primary" disabled>
          Execute Trade (Backend)
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <Select value={filterPair} onValueChange={setFilterPair}>
          <SelectTrigger className="w-[140px] bg-card border-border">
            <SelectValue placeholder="All Pairs" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Pairs</SelectItem>
            {pairs.map((p) => (
              <SelectItem key={p} value={p}>{p}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filterAction} onValueChange={setFilterAction}>
          <SelectTrigger className="w-[120px] bg-card border-border">
            <SelectValue placeholder="All Actions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="BUY">BUY</SelectItem>
            <SelectItem value="SELL">SELL</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="glass">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">Time</TableHead>
                <TableHead className="text-xs">Pair</TableHead>
                <TableHead className="text-xs">Action</TableHead>
                <TableHead className="text-xs text-right">Size</TableHead>
                <TableHead className="text-xs text-right">Entry</TableHead>
                <TableHead className="text-xs text-right">Fees</TableHead>
                <TableHead className="text-xs">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((t) => (
                <TableRow
                  key={t.id}
                  className="cursor-pointer hover:bg-accent/50"
                  onClick={() => setSelectedTrade(t)}
                >
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {new Date(t.executed_at).toLocaleString()}
                  </TableCell>
                  <TableCell className="font-mono text-xs">{t.pair}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={t.action === "BUY" ? "text-profit border-profit/30" : "text-loss border-loss/30"}>
                      {t.action}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs">{t.size}</TableCell>
                  <TableCell className="text-right font-mono text-xs">${Number(t.entry_price ?? 0).toLocaleString()}</TableCell>
                  <TableCell className="text-right font-mono text-xs">${t.fees}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">{t.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                    {isLoading ? "Loading..." : "No trades found"}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Trade Detail Dialog */}
      <Dialog open={!!selectedTrade} onOpenChange={() => setSelectedTrade(null)}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-mono">
              {selectedTrade?.pair} — {selectedTrade?.action}
            </DialogTitle>
          </DialogHeader>
          {selectedTrade && (
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-muted-foreground">Size:</span> <span className="font-mono">{selectedTrade.size}</span></div>
              <div><span className="text-muted-foreground">Entry:</span> <span className="font-mono">${Number(selectedTrade.entry_price ?? 0).toLocaleString()}</span></div>
              <div><span className="text-muted-foreground">Stop Loss:</span> <span className="font-mono">${Number(selectedTrade.stop_loss ?? 0).toLocaleString()}</span></div>
              <div><span className="text-muted-foreground">Take Profit:</span> <span className="font-mono">${Number(selectedTrade.take_profit ?? 0).toLocaleString()}</span></div>
              <div><span className="text-muted-foreground">Slippage:</span> <span className="font-mono">{selectedTrade.slippage}</span></div>
              <div><span className="text-muted-foreground">Exec Time:</span> <span className="font-mono">{selectedTrade.execution_time}</span></div>
              <div><span className="text-muted-foreground">Fees:</span> <span className="font-mono">${selectedTrade.fees}</span></div>
              <div><span className="text-muted-foreground">Status:</span> <Badge variant="secondary">{selectedTrade.status}</Badge></div>
              <div className="col-span-2"><span className="text-muted-foreground">Reason:</span> {selectedTrade.reason}</div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
