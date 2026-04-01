import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAgentIdentity } from "@/hooks/use-trades";
import { Fingerprint, ExternalLink } from "lucide-react";

export default function Identity() {
  const { data: agent } = useAgentIdentity();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Agent Identity</h1>
        <p className="text-sm text-muted-foreground">ERC-8004 on-chain identity</p>
      </div>

      <Card className="glass">
        <CardContent className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 rounded-xl bg-primary/10">
              <Fingerprint className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Agent Name</p>
              <p className="text-2xl font-bold">{agent?.name ?? "Not Registered"}</p>
            </div>
            <Badge variant="outline" className="ml-auto">
              {agent ? "Registered" : "Unregistered"}
            </Badge>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Wallet Address</p>
              {agent?.address ? (
                <div className="flex items-center gap-2">
                  <code className="text-sm font-mono bg-muted px-3 py-2 rounded-md break-all">
                    {agent.address}
                  </code>
                  <a
                    href={`https://etherscan.io/address/${agent.address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">No address registered</p>
              )}
            </div>

            {agent?.registered_at && (
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Registered At</p>
                <p className="font-mono text-sm">{new Date(agent.registered_at).toLocaleString()}</p>
              </div>
            )}

            {agent?.metadata && (
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Metadata</p>
                <pre className="text-xs font-mono bg-muted p-3 rounded-md overflow-auto max-h-48">
                  {JSON.stringify(agent.metadata, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="glass">
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">ERC-8004 Standard</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>ERC-8004 defines on-chain identity for autonomous AI agents, enabling:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Verifiable agent identity on Ethereum</li>
            <li>Reputation attestation linked to wallet</li>
            <li>Cross-protocol agent discovery</li>
            <li>On-chain metadata storage</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
