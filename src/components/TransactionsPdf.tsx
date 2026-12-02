/* eslint-disable tailwindcss/no-custom-classname */

import { Document, Page, Text, View } from "@react-pdf/renderer";
import { createTw } from "@react-pdf/tailwind";

import type { StoreTransaction } from "@/types/Transaction";

import { formatCurrency, formatDate } from "@/utils/formatters";
import { transactionPropsOrder } from "@/libs/transactionPropsLabels";
import { translate } from "@/utils/translate";

const tw = createTw({
  colors: {
    neutral_50: "#f6f8fb",
    neutral_100: "#e9edf4",
    neutral_200: "#d6dde8",
    neutral_300: "#bdc8d8",
    neutral_400: "#9aa8bd",
    neutral_500: "#78889f",
    neutral_600: "#5b6b82",
    neutral_700: "#465469",
    neutral_800: "#333f50",
    neutral_900: "#252f3d",
    neutral_950: "#161d27",
  },
});

export default function TransactionsPDF({
  transactions,
}: {
  transactions: StoreTransaction[];
}) {
  return (
    <Document title="Lista de transações">
      <Page size="A4" style={tw("bg-white p-8")}>
        {/* Header */}
        <View style={tw("border-neutral_200 mb-6 border-b pb-4")}>
          <Text style={tw("text-neutral_950 text-2xl font-bold")}>
            Lista de transações
          </Text>
          <Text style={tw("text-neutral_500 mt-2 text-xs")}>
            {transactions.length} transações registradas
          </Text>
        </View>

        {/* Table header */}
        <View
          style={tw(
            "bg-neutral_100 flex flex-row items-center rounded-t-md p-3",
          )}
        >
          {transactionPropsOrder.map((id, index) => (
            <Text
              key={id}
              style={[
                tw("text-neutral_700 text-xs font-bold"),
                { flex: index === 0 ? 2 : 1 },
              ]}
            >
              {translate("property", id)}
            </Text>
          ))}
        </View>

        {/* Table rows */}
        {transactions.map(
          ({ amount, category, date, id, title, type }, index) => (
            <View
              key={id}
              style={[
                tw(
                  "border-neutral_200 flex flex-row items-center border-b p-3",
                ),
                tw(index % 2 === 0 ? "bg-white" : "bg-neutral_50"),
              ]}
              wrap={false}
            >
              <Text
                style={[
                  tw("text-neutral_900 text-xs font-medium"),
                  { flex: 2 },
                ]}
              >
                {title}
              </Text>

              <Text style={[tw("text-neutral_700 text-xs"), { flex: 1 }]}>
                {formatCurrency(amount)}
              </Text>

              <Text style={[tw("text-neutral_700 text-xs"), { flex: 1 }]}>
                {translate("type", type)}
              </Text>

              <Text style={[tw("text-neutral_700 text-xs"), { flex: 1 }]}>
                {translate("category", category)}
              </Text>

              <Text style={[tw("text-neutral_700 text-xs"), { flex: 1 }]}>
                {formatDate(date)}
              </Text>
            </View>
          ),
        )}

        {/* Footer */}
        <View
          fixed
          style={tw(
            "absolute inset-x-8 bottom-4 flex flex-row justify-between",
          )}
        >
          <Text style={tw("text-neutral_400 text-xs")}>
            Relatório de transações
          </Text>
          <Text
            render={({ pageNumber, totalPages }) =>
              `Página ${pageNumber} de ${totalPages}`
            }
            style={tw("text-neutral_400 text-xs")}
          />
        </View>
      </Page>
    </Document>
  );
}
