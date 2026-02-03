import { ScrollView, View, Text, TextInput } from "react-native";
import { ArrowLeft, Share2, Search, SlidersHorizontal, CalendarDays } from "lucide-react-native";

const PRIMARY = "#1C86E3";

type PillProps = { label: string; active: boolean };
type MonthProps = { title: string; total: string };
type TxnProps = {
  title: string;
  date: string;
  amount: string;
  bank?: string;
  badge?: string;
  status?: string;
};

export default function Activity() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F6F7FB" }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      {/* Header */}
      <View
        style={{
          backgroundColor: PRIMARY,
          paddingTop: 44,
          paddingBottom: 16,
          paddingHorizontal: 16,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <ArrowLeft size={22} color="#fff" />
        <Text style={{ color: "#fff", fontSize: 20, fontWeight: "800" }}>Activity</Text>
        <Share2 size={20} color="#fff" />
      </View>

      {/* Search + filter */}
      <View style={{ marginTop: 14, paddingHorizontal: 16 }}>
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 12,
            elevation: 4,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 12,
            height: 46,
          }}
        >
          <Search size={18} color="#9CA3AF" />
          <TextInput
            placeholder="Search eMAS"
            placeholderTextColor="#9CA3AF"
            style={{ flex: 1, marginLeft: 10, fontSize: 14 }}
          />
          <SlidersHorizontal size={18} color="#2563EB" />
        </View>
      </View>

      {/* Month pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 16, paddingHorizontal: 12 }}
        contentContainerStyle={{ gap: 10 }}
      >
        {["April", "July", "October", "November", "December"].map((m) => (
          <Pill key={m} label={m} active={m === "November"} />
        ))}
      </ScrollView>

      {/* List */}
      <ListMonth title="November 2025" total="-Rp50.000" />
      <Txn title="MyTelkomsel-DANA" date="03 Nov 2025 • 09:23" amount="-Rp50.000" badge="eMAS" />

      <ListMonth title="October 2025" total="-Rp329.779" />
      <Txn title="Top Up" date="31 Oct 2025 • 06:42" amount="+Rp50.000" bank="mandiri" />
      <Txn title="itemku.com - TR000..." date="11 Oct 2025 • 06:21" amount="-Rp6.308" badge="eMAS" />
      <Txn title="Steam Purchase" date="06 Oct 2025 • 09:56" amount="-Rp96.352" badge="eMAS" />
      <Txn title="Top Up" date="06 Oct 2025 • 09:55" amount="+Rp80.000" bank="mandiri" />
      <Txn title="itemku.com - TR000..." date="05 Oct 2025 • 15:23" amount="-Rp7.359" status="Failed" />
      <Txn title="itemku.com - TR000..." date="03 Oct 2025 • 17:06" amount="-Rp19.111" />
    </ScrollView>
  );
}

function Pill({ label, active }: PillProps) {
  return (
    <View
      style={{
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 14,
        backgroundColor: active ? PRIMARY : "#E5E7EB",
      }}
    >
      <Text style={{ color: active ? "#fff" : "#4B5563", fontWeight: "700", fontSize: 12 }}>{label}</Text>
    </View>
  );
}

function ListMonth({ title, total }: MonthProps) {
  return (
    <View style={{ paddingHorizontal: 16, marginTop: 18 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={{ fontSize: 14, fontWeight: "800", color: "#111827" }}>{title}</Text>
        <Text style={{ fontSize: 14, fontWeight: "700", color: "#2563EB" }}>{total}</Text>
      </View>
    </View>
  );
}

function Txn({ title, date, amount, bank, badge, status }: TxnProps) {
  const isIncome = amount.trim().startsWith("+");
  const color = isIncome ? "#16A34A" : "#DC2626";
  return (
    <View
      style={{
        backgroundColor: "#fff",
        marginHorizontal: 12,
        marginTop: 10,
        borderRadius: 14,
        padding: 14,
        elevation: 2,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1 }}>
        <View
          style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            backgroundColor: "#E5F1FF",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CalendarDays size={22} color="#1C86E3" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, fontWeight: "700", color: "#111827" }}>{title}</Text>
          <Text style={{ marginTop: 2, fontSize: 12, color: "#6B7280" }}>{date}</Text>
          {status ? (
            <Text style={{ marginTop: 2, fontSize: 12, color: status === "Failed" ? "#DC2626" : "#6B7280" }}>
              {status}
            </Text>
          ) : null}
        </View>
      </View>

      <View style={{ alignItems: "flex-end", gap: 6 }}>
        <Text style={{ fontSize: 14, fontWeight: "700", color }}>{amount}</Text>
        {badge ? (
          <View
            style={{
              backgroundColor: "#E5F1FF",
              borderRadius: 10,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <Text style={{ fontSize: 11, fontWeight: "700", color: "#2563EB" }}>{badge}</Text>
          </View>
        ) : null}
        {bank ? (
          <View
            style={{
              borderWidth: 1,
              borderColor: "#D1D5DB",
              borderRadius: 10,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          >
            <Text style={{ fontSize: 11, fontWeight: "700", color: "#4B5563" }}>{bank}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}
