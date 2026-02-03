import { useState, type ReactNode } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import {
  Eye, EyeOff, Scan, Send, ArrowDownToLine, ArrowDownLeft,
  Ticket, Coins, Gift, CreditCard, Target, Gamepad2, Play, Grid3x3,
  Bell, MapPin, ShieldCheck, Droplets, Wifi, Phone
} from "lucide-react-native";

const PRIMARY = "#3F8CE2";
const PAGE_BG = "#F4F9FF";
const USER_NAME = "Hi, Dana User";

type CardProps = { children: ReactNode; noPad?: boolean };
type ActionProps = { icon: ReactNode; label: string };
type ServiceProps = { icon: ReactNode; label: string };
type RowProps = { icon: ReactNode; title: string; subtitle: string };
type PillProps = { label: string };
type SectionProps = { title: string; cta: string };
type WhatsProps = { icon: any; title: string; subtitle: string };
type InfoProps = { icon: ReactNode; label: string };

export default function Home() {
  const [showSaldo, setShowSaldo] = useState(true);
  const saldo = "49.000";
  const hidden = "•".repeat(saldo.length + 3);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: PAGE_BG }} showsVerticalScrollIndicator={false}>
      {/* Header + quick actions */}
      <View
        style={{
          backgroundColor: PRIMARY,
          paddingTop: 44,
          paddingBottom: 22,
          paddingHorizontal: 16,
          borderBottomLeftRadius: 26,
          borderBottomRightRadius: 26,
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View>
            <Text style={{ color: "#fff", fontSize: 22, fontWeight: "800" }}>DANA</Text>
            <Text style={{ color: "#E5ECFF", marginTop: 4, fontWeight: "600", fontSize: 13 }}>{USER_NAME}</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", columnGap: 12 }}>
            <Bell size={18} color="#fff" />
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#22C55E" }} />
          </View>
        </View>

        <View
          style={{
            marginTop: 14,
            backgroundColor: "rgba(255,255,255,0.16)",
            alignSelf: "flex-start",
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 14,
            flexDirection: "row",
            alignItems: "center",
            columnGap: 8,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>Rp {showSaldo ? saldo : hidden}</Text>
          <TouchableOpacity onPress={() => setShowSaldo(!showSaldo)}>
            {showSaldo ? <Eye size={16} color="#fff" /> : <EyeOff size={16} color="#fff" />}
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 18,
            paddingHorizontal: 6,
          }}
        >
          <Action icon={<Scan size={24} color="#fff" />} label="Scan" />
          <Action icon={<ArrowDownToLine size={24} color="#fff" />} label="Top Up" />
          <Action icon={<Send size={24} color="#fff" />} label="Send" />
          <Action icon={<ArrowDownLeft size={24} color="#fff" />} label="Request" />
        </View>
      </View>

      {/* Voucher card */}
      <Card>
        <RowLeft
          icon={<Ticket size={24} color="#FF9F0A" />}
          title="Diskon Rp40Rb"
          subtitle="Yuk Belanja Di Lazada"
        />
        <Pill label="AMBIL" />
      </Card>

      {/* Services grid */}
      <Card>
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 12 }}>
          <Service icon={<Ticket size={26} color="#EAB308" />} label="Voucher & Rewards" />
          <Service icon={<Coins size={26} color="#F59E0B" />} label="Emas" />
          <Service icon={<Gift size={26} color="#0EA5E9" />} label="DANA Kaget" />
          <Service icon={<CreditCard size={26} color="#6B7280" />} label="Saldo Digital" />
          <Service icon={<Ticket size={26} color="#FF9F0A" />} label="DANA Deals" />
          <Service icon={<Target size={26} color="#3B82F6" />} label="DANA Goals" />
          <Service icon={<Gamepad2 size={26} color="#3F8CE2" />} label="Games" />
          <Service icon={<Grid3x3 size={26} color="#111827" />} label="Lainnya" />
        </View>
      </Card>

      {/* Feed */}
      <Card>
        <Section title="Feed" cta="EXPLORE" />
        <View style={{ flexDirection: "row", alignItems: "center", columnGap: 12, marginTop: 12 }}>
          <Image
            source={require("../../assets/images/download (8).jpeg")}
            style={{ width: 32, height: 32, borderRadius: 8 }}
          />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 13, fontWeight: "700" }}>
              Your friends just received Pulsa Voucher
            </Text>
            <Text style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>from DANA Surprise</Text>
          </View>
        </View>
      </Card>

      {/* Banner */}
      <Card noPad>
        <Image
          source={require("../../assets/images/download.jpeg")}
          style={{ width: "100%", height: 140, borderRadius: 14 }}
          resizeMode="cover"
        />
        <TouchableOpacity
          style={{
            position: "absolute",
            right: 12,
            bottom: 12,
            backgroundColor: "#2563EB",
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 12 }}>COBA SEKARANG</Text>
        </TouchableOpacity>
      </Card>

      {/* What’s New */}
      <Card>
        <Section title="What’s New" cta="VIEW PROMO" />
        <Whats
          icon={require("../../assets/images/download (8).jpeg")}
          title="Borong eMAS di DANA"
          subtitle="Menangkan gadget & hadiah lainnya"
        />
        <Whats
          icon={require("../../assets/images/download (9).jpeg")}
          title="Pakai Kirim ke Group"
          subtitle="Transfer praktis ke banyak orang"
        />
        <Whats
          icon={require("../../assets/images/download (10).jpeg")}
          title="Serbu Diskon Lazada"
          subtitle="Pakai DANA Diskon s/d Rp40RB!!"
        />
        <TouchableOpacity
          style={{
            marginTop: 18,
            borderWidth: 1,
            borderColor: PRIMARY,
            paddingVertical: 12,
            borderRadius: 10,
            alignItems: "center",
          }}
        >
          <Text style={{ color: PRIMARY, fontWeight: "700", fontSize: 12 }}>VIEW ALL NEWS</Text>
        </TouchableOpacity>
      </Card>

      {/* Nearby */}
      <Card>
        <Section title="Nearby" cta="EXPLORE" />
        <View style={{ marginTop: 14, alignItems: "center" }}>
          <MapPin size={48} color="#9CA3AF" />
          <Text style={{ marginTop: 8, fontSize: 13, fontWeight: "700", textAlign: "center" }}>
            Looks like there’s no merchant around you yet
          </Text>
          <Text style={{ fontSize: 12, color: "#6B7280", marginTop: 4 }}>
            Let’s search another place!
          </Text>
        </View>
      </Card>

      {/* Protection */}
      <Card>
        <RowLeft
          icon={<ShieldCheck size={26} color="#3B82F6" />}
          title="DANA PROTECTION"
          subtitle="Safe for transactions"
        />
        <Pill label="DISCOVER" />
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 14,
            paddingHorizontal: 6,
          }}
        >
          <InfoItem icon={<Phone size={18} color="#0EA5E9" />} label="Customer Data Protection" />
          <InfoItem icon={<Droplets size={18} color="#3B82F6" />} label="Safe Transaction" />
          <InfoItem icon={<Wifi size={18} color="#2563EB" />} label="24/7 Live Assistance" />
        </View>
      </Card>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

/* --- inline subcomponents --- */
function Card({ children, noPad }: CardProps) {
  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        marginHorizontal: 16,
        marginTop: 14,
        borderRadius: 16,
        elevation: 4,
        padding: noPad ? 0 : 16,
      }}
    >
      {children}
    </View>
  );
}

function Action({ icon, label }: ActionProps) {
  return (
    <TouchableOpacity style={{ alignItems: "center", width: "25%" }}>
      <View style={{ padding: 12, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.18)" }}>
        {icon}
      </View>
      <Text style={{ color: "#fff", fontSize: 12, fontWeight: "700", marginTop: 6 }}>{label}</Text>
    </TouchableOpacity>
  );
}

function Service({ icon, label }: ServiceProps) {
  return (
    <TouchableOpacity
      style={{
        width: "22%",
        backgroundColor: "#F6F8FB",
        borderRadius: 14,
        paddingVertical: 14,
        alignItems: "center",
      }}
    >
      {icon}
      <Text style={{ marginTop: 8, fontSize: 11, fontWeight: "600", textAlign: "center" }}>{label}</Text>
    </TouchableOpacity>
  );
}

function RowLeft({ icon, title, subtitle }: RowProps) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", columnGap: 12 }}>
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          backgroundColor: "#F6F8FB",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </View>
      <View>
        <Text style={{ fontSize: 14, fontWeight: "700" }}>{title}</Text>
        <Text style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{subtitle}</Text>
      </View>
    </View>
  );
}

function Pill({ label }: PillProps) {
  return (
    <TouchableOpacity
      style={{
        backgroundColor: PRIMARY,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        alignSelf: "center",
        marginTop: 10,
      }}
    >
      <Text style={{ color: "#fff", fontWeight: "700", fontSize: 12 }}>{label}</Text>
    </TouchableOpacity>
  );
}

function Section({ title, cta }: SectionProps) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
      <Text style={{ fontSize: 14, fontWeight: "700" }}>{title}</Text>
      <TouchableOpacity
        style={{
          borderWidth: 1,
          borderColor: PRIMARY,
          paddingHorizontal: 12,
          paddingVertical: 8,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: PRIMARY, fontWeight: "700", fontSize: 12 }}>{cta}</Text>
      </TouchableOpacity>
    </View>
  );
}

function Whats({ icon, title, subtitle }: WhatsProps) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", columnGap: 12, marginTop: 16 }}>
      <Image source={icon} style={{ width: 30, height: 30 }} resizeMode="contain" />
      <View>
        <Text style={{ fontSize: 12, fontWeight: "700" }}>{title}</Text>
        <Text style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{subtitle}</Text>
      </View>
    </View>
  );
}

function InfoItem({ icon, label }: InfoProps) {
  return (
    <View style={{ alignItems: "center", width: "32%" }}>
      <View style={{ backgroundColor: "#F6F8FB", borderRadius: 10, padding: 10, marginBottom: 6 }}>
        {icon}
      </View>
      <Text style={{ fontSize: 11, fontWeight: "600", textAlign: "center" }}>{label}</Text>
    </View>
  );
}
