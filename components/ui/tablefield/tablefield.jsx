import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function TableField({ children }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-(--card-bg-hover)">
          <TableHead className="p-3 w-25 text-(--text-primary)">Rank</TableHead>
          <TableHead className="p-3 w-25 text-(--text-primary)">Coin</TableHead>
          <TableHead className="p-3 text-(--text-primary)">Price</TableHead>
          <TableHead className="p-3 text-(--text-primary)">24h</TableHead>
          <TableHead className="p-3 text-right text-(--text-primary)">
            Market Cap
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>{children}</TableBody>
    </Table>
  );
}
