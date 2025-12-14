import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { trpc } from "@/lib/trpc";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function AdminSignups() {
  const { user, loading: authLoading } = useAuth();
  const { data: signups, isLoading } = trpc.betaSignup.list.useQuery();
  const exportMutation = trpc.betaSignup.exportCsv.useQuery(undefined, {
    enabled: false,
  });

  const handleExport = async () => {
    try {
      const result = await exportMutation.refetch();
      if (result.data) {
        const blob = new Blob([result.data.csv], { type: "text/csv" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = result.data.filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        toast.success("CSV exported successfully");
      }
    } catch (error) {
      toast.error("Failed to export CSV");
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    window.location.href = getLoginUrl();
    return null;
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Beta Signups</h1>
            <p className="text-muted-foreground mt-2">
              {signups?.length || 0} total signups
            </p>
          </div>
          <Button onClick={handleExport} disabled={exportMutation.isFetching}>
            {exportMutation.isFetching ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Download className="mr-2 h-4 w-4" />
            )}
            Export CSV
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : !signups || signups.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No signups yet
          </div>
        ) : (
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Browser</TableHead>
                  <TableHead>Roles</TableHead>
                  <TableHead>Industries</TableHead>
                  <TableHead>How Heard</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {signups.map((signup) => (
                  <TableRow key={signup.id}>
                    <TableCell className="font-medium">
                      {signup.firstName} {signup.lastName}
                    </TableCell>
                    <TableCell>{signup.email}</TableCell>
                    <TableCell>{signup.webBrowser}</TableCell>
                    <TableCell>{signup.roles.join(", ")}</TableCell>
                    <TableCell>{signup.industries.join(", ")}</TableCell>
                    <TableCell className="max-w-xs truncate">
                      {signup.howHeard || "-"}
                    </TableCell>
                    <TableCell>
                      {new Date(signup.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}
