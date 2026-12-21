import CryptoChart from "@/components/ui/chart/chart";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import CryptoInfos from "@/components/ui/cryptoInfo/cryptoInfo";

const PRICE_CHANGE_PERIODS = [
  { label: "24h", dataKey: "price_change_percentage_24h" },
  { label: "7d", dataKey: "price_change_percentage_7d" },
  { label: "30d", dataKey: "price_change_percentage_30d" },
  { label: "60d", dataKey: "price_change_percentage_60d" },
];

function formatPercentage(percentageValue) {
  if (typeof percentageValue !== "number") {
    return "—";
  }

  const sign = percentageValue > 0 ? "+" : "";
  return `${sign}${percentageValue.toFixed(2)}%`;
}

function getPercentageColorClass(percentageValue) {
  if (typeof percentageValue !== "number") {
    return "text-(--text-secondary)";
  }

  return percentageValue >= 0 ? "text-green-500" : "text-red-500";
}

export default function ContentReceiver({ contentType, data, cryptoDetail }) {
  const marketData = cryptoDetail?.market_data;
  console.log(marketData);

  switch (contentType) {
    case "overview":
      return (
        <>
          {/* chart */}
          <div className="flex justify-center items-center overflow-hidden rounded-md p-3">
            <CryptoChart data={data} />
          </div>
          <div className="flex justify-center items-center">
            <Table className="w-full">
              <TableCaption>Price change percentage</TableCaption>

              <TableHeader>
                <TableRow className="hover:bg-(--card-bg-hover)">
                  {PRICE_CHANGE_PERIODS.map((period) => (
                    <TableHead
                      key={period.dataKey}
                      className="p-3 text-center text-(--text-primary)"
                    >
                      {period.label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>

              <TableBody>
                <TableRow className="hover:bg-(--card-bg-hover)">
                  {PRICE_CHANGE_PERIODS.map((period) => {
                    const percentageValue = marketData[period.dataKey];

                    return (
                      <TableCell
                        key={period.dataKey}
                        className={`p-4 text-center font-medium ${getPercentageColorClass(percentageValue)}`}
                      >
                        {formatPercentage(percentageValue)}
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </>
      );
      break;
    case "info":
      return <CryptoInfos data={data} cryptoDetail={cryptoDetail} />;
      break;
  }
}
