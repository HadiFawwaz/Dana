import { useRouter } from "expo-router";
import {
  ArrowDownCircle,
  ArrowRight,
  ArrowUpCircle,
  PiggyBank,
  Plus,
  QrCode,
  ShieldAlert,
  Target,
  Users,
  Wallet,
} from "lucide-react-native";
import type { ReactNode } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const PRIMARY = "#0D8AF0";

export default function Account() {
  const router = useRouter();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F5F7FB" }} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={{ backgroundColor: PRIMARY, paddingTop: 42, paddingBottom: 26, paddingHorizontal: 16 }}>
        <View style={{ flexDirection: "row", justifyContent: "center", gap: 12, marginBottom: 18 }}>
          <Pill label="Personal" active />
          <Pill label="Bisnis" onPress={() => router.push("/bisnis")} />
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          <View
            style={{
              width: 66,
              height: 66,
              borderRadius: 33,
              backgroundColor: "#E6F0FF",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: "#CFE0FF",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "#7EA6FF", fontSize: 26, fontWeight: "800" }}>👤</Text>
            </View>
          </View>

          <View style={{ flex: 1, gap: 10 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <Text style={{ color: "#E7F3FF", fontWeight: "700", fontSize: 20, letterSpacing: 2 }}>
                08 • • • • • • 48
              </Text>
              <ArrowRight size={18} color="#E7F3FF" />
            </View>
            <View style={{ flexDirection: "row", gap: 12, marginTop: 4 }}>
              <Chip label="MY QR" outline icon={<QrCode size={14} color="#E7F3FF" />} />
              <Chip label="Xtra Protection" ghost textColor="#F87171" icon={<ShieldAlert size={14} color="#F87171" />} />
            </View>
          </View>
        </View>
      </View>

      {/* Premium card */}
      <View
        style={{
          backgroundColor: "#FFF9F3",
          marginHorizontal: 12,
          marginTop: -12,
          borderRadius: 18,
          elevation: 5,
          padding: 16,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <View
          style={{
            width: 54,
            height: 54,
            borderRadius: 14,
            backgroundColor: "#FFEFE3",
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 1,
            borderColor: "#FFDCC4",
          }}
        >
          <ShieldAlert size={26} color="#EF4444" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: "#6B7280", fontWeight: "700", fontSize: 14 }}>Status DANA Premium</Text>
          <Text style={{ color: "#DC2626", fontWeight: "800", fontSize: 17 }}>DANA Premium Failed</Text>
        </View>
        <ArrowRight size={18} color="#9CA3AF" />
      </View>

      {/* Shortcuts */}
      <View
        style={{
          backgroundColor: "#fff",
          marginHorizontal: 12,
          marginTop: 12,
          borderRadius: 14,
          elevation: 2,
          paddingVertical: 18,
          paddingHorizontal: 12,
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          rowGap: 18,
        }}
      >
        <Shortcut label="Balance" desc="Rp236" icon={<Wallet size={22} color="#0D8AF0" />} tileBg="#EAF2FF" />
        <Shortcut label="DANA+" desc="Daily Reward!" icon={<Plus size={22} color="#0D8AF0" />} tileBg="#EAF2FF" />
        <Shortcut label="DANA Goals" desc="Create goals!" icon={<Target size={22} color="#EF4444" />} tileBg="#FFECEC" />
        <Shortcut label="Family Account" desc="Let's Activate!" icon={<Users size={22} color="#F59E0B" />} tileBg="#FFF4E6" />
        <Shortcut label="eMAS" desc="Start Investing" icon={<PiggyBank size={22} color="#F59E0B" />} tileBg="#FFF7EB" />
      </View>

      {/* Income / Expense */}
      <View
        style={{
          backgroundColor: "#fff",
          marginHorizontal: 12,
          marginTop: 12,
          borderRadius: 14,
          elevation: 2,
          flexDirection: "row",
        }}
      >
        <InfoRow title="Income" value="Rp0" up />
        <View style={{ width: 1, backgroundColor: "#E5E7EB" }} />
        <InfoRow title="Expense" value="Rp0" />
      </View>

      {/* Menu list */}
      <View style={{ marginHorizontal: 12, marginTop: 12, backgroundColor: "#fff", borderRadius: 14, elevation: 2 }}>
        {["My Bills", "Voucher Promo", "Settings", "General Info"].map((item, idx) => (
          <View
            key={item}
            style={{
              paddingVertical: 14,
              paddingHorizontal: 16,
              borderBottomWidth: idx === 3 ? 0 : 1,
              borderBottomColor: "#E5E7EB",
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: "700", color: "#0F172A" }}>{item}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={{
          marginHorizontal: 12,
          marginVertical: 20,
          backgroundColor: "#EF4444",
          paddingVertical: 14,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Pill({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={{
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 18,
        backgroundColor: active ? "#fff" : "#6DA6E6",
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      <Text style={{ color: active ? PRIMARY : "#E5ECFF", fontWeight: "800", fontSize: 15 }}>{label}</Text>
    </TouchableOpacity>
  );
}

function Chip({
  label,
  icon,
  outline,
  ghost,
  textColor,
}: {
  label: string;
  icon?: ReactNode;
  outline?: boolean;
  ghost?: boolean;
  textColor?: string;
}) {
  return (
    <View
      style={{
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 16,
        backgroundColor: ghost ? "rgba(255,255,255,0.15)" : outline ? "transparent" : "rgba(255,255,255,0.2)",
        borderWidth: outline ? 1 : 0,
        borderColor: outline ? "rgba(255,255,255,0.7)" : "transparent",
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
      }}
    >
      {icon}
      <Text style={{ color: textColor || "#fff", fontWeight: "700", fontSize: 12 }}>{label}</Text>
    </View>
  );
}

function Shortcut({ label, desc, icon, tileBg }: { label: string; desc: string; icon: ReactNode; tileBg: string }) {
  return (
    <View style={{ width: "32%", alignItems: "center", gap: 6 }}>
      <View
        style={{
          width: 60,
          height: 60,
          borderRadius: 14,
          backgroundColor: tileBg,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </View>
      <Text style={{ fontSize: 13, fontWeight: "700", color: "#0F172A", textAlign: "center" }}>{label}</Text>
      <Text style={{ fontSize: 11, color: "#2563EB", textAlign: "center" }}>{desc}</Text>
    </View>
  );
}

function InfoRow({ title, value, up }: { title: string; value: string; up?: boolean }) {
  return (
    <View style={{ flex: 1, padding: 14, alignItems: "center" }}>
      {up ? <ArrowUpCircle size={18} color="#16A34A" /> : <ArrowDownCircle size={18} color="#F59E0B" />}
      <Text style={{ color: "#6B7280", fontWeight: "600", marginTop: 4 }}>{title}</Text>
      <Text style={{ color: up ? "#16A34A" : "#DC2626", fontWeight: "800", marginTop: 4 }}>{value}</Text>
    </View>
  );
}
