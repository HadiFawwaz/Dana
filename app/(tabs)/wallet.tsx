import { ScrollView, View, Text, TouchableOpacity, TextInput, Modal } from "react-native";
import { Plus, Search, ShieldCheck, CreditCard, LineChart, Ticket, X } from "lucide-react-native";
import { useState } from "react";

const PRIMARY = "#1C86E3";

export default function Wallet() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [summary, setSummary] = useState<{ name: string; phone: string; amount: string }>({
    name: "-",
    phone: "-",
    amount: "0",
  });

  const formatRp = (value: string) => {
    if (!value) return "";
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const handleSend = () => {
    const nominal = amount || "0";
    setSummary({ name: name || "-", phone: phone || "-", amount: `Rp ${nominal}` });
    setShowSummary(true);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F6F7FB" }} showsVerticalScrollIndicator={false}>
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
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <ShieldCheck size={22} color="#fff" />
          <Text style={{ color: "#fff", fontSize: 14, fontWeight: "700" }}>DANA PROTECTION</Text>
        </View>
        <Text style={{ color: "#fff", fontSize: 20, fontWeight: "800" }}>Wallet</Text>
        <TouchableOpacity
          style={{
            backgroundColor: "#fff",
            width: 32,
            height: 32,
            borderRadius: 16,
            alignItems: "center",
            justifyContent: "center",
          }}
          onPress={() => setShowForm(true)}
        >
          <Plus size={18} color={PRIMARY} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={{ marginTop: 10, paddingHorizontal: 16 }}>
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
            placeholder="Looking for something in wallet?"
            placeholderTextColor="#9CA3AF"
            style={{ flex: 1, marginLeft: 10, fontSize: 14 }}
          />
        </View>
      </View>

      {/* Sections */}
      <SectionGroup
        title="PAYMENT METHOD"
        right="1 CARD"
        icon={<CreditCard size={26} color="#1B76D9" />}
        cardTitle="Save your bank cards!"
        cardDesc="Transaction just become more less hassle."
        cta="OPEN"
        action="+ ADD"
        heroColor="#4CA3F8"
      />

      <Wave />

      <SectionGroup
        title="INVESTMENT"
        icon={<LineChart size={26} color="#F59E0B" />}
        cardTitle="It’s time to invest!"
        cardDesc="Start investing even from a small amount."
        cta="OPEN"
        action="+ ADD"
        heroColor="#F5B520"
      />

      <Wave />

      <SectionGroup
        title="VOUCHER & TICKET"
        icon={<Ticket size={26} color="#0EA5E9" />}
        cardTitle="Voucher & Ticket"
        cardDesc="Also find your vouchers & travel tickets here."
        cta="OPEN"
        action="PURCHASE"
        heroColor="#FF9F55"
      />

      <View style={{ height: 28 }} />

      {/* Modal Transfer */}
      <Modal transparent visible={showForm} animationType="slide" onRequestClose={() => setShowForm(false)}>
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}>
          <View
            style={{
              backgroundColor: "#fff",
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: 20,
              gap: 12,
            }}
          >
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={{ fontSize: 16, fontWeight: "800" }}>Transfer Cepat</Text>
              <TouchableOpacity onPress={() => setShowForm(false)}>
                <X size={22} color="#6B7280" />
              </TouchableOpacity>
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ color: "#475569", fontWeight: "600" }}>Nomor Penerima</Text>
              <TextInput
                value={phone}
                onChangeText={(t) => setPhone(t.replace(/[^0-9]/g, ""))}
                placeholder="08xxxxxxxxxx"
                keyboardType="phone-pad"
                style={{
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  borderRadius: 10,
                  paddingHorizontal: 12,
                  height: 48,
                  backgroundColor: "#F9FAFB",
                }}
              />
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ color: "#475569", fontWeight: "600" }}>Nama Penerima</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Masukkan nama"
                style={{
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  borderRadius: 10,
                  paddingHorizontal: 12,
                  height: 48,
                  backgroundColor: "#F9FAFB",
                }}
              />
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ color: "#475569", fontWeight: "600" }}>Jumlah (Rp)</Text>
              <TextInput
                value={amount}
                onChangeText={(t) => {
                  const digits = t.replace(/[^0-9]/g, "");
                  setAmount(formatRp(digits));
                }}
                placeholder="0"
                keyboardType="numeric"
                style={{
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  borderRadius: 10,
                  paddingHorizontal: 12,
                  height: 48,
                  backgroundColor: "#F9FAFB",
                }}
              />
            </View>

            <TouchableOpacity
              onPress={() => {
                handleSend();
                setShowForm(false);
                setName("");
                setPhone("");
                setAmount("");
              }}
              style={{
                backgroundColor: PRIMARY,
                borderRadius: 12,
                paddingVertical: 14,
                alignItems: "center",
                marginTop: 6,
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>Kirim Sekarang</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Summary Modal */}
      <Modal transparent visible={showSummary} animationType="fade" onRequestClose={() => setShowSummary(false)}>
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.45)", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 20,
              width: "100%",
              gap: 12,
              elevation: 6,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.18,
              shadowRadius: 8,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "800", color: "#0F172A" }}>Transfer Created</Text>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={{ color: "#475569", fontWeight: "600" }}>Penerima</Text>
              <Text style={{ color: "#0F172A", fontWeight: "700" }}>{summary.name}</Text>
            </View>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={{ color: "#475569", fontWeight: "600" }}>Nomor</Text>
              <Text style={{ color: "#0F172A", fontWeight: "700" }}>{summary.phone}</Text>
            </View>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={{ color: "#475569", fontWeight: "600" }}>Nominal</Text>
              <Text style={{ color: "#0F172A", fontWeight: "800" }}>{summary.amount}</Text>
            </View>
            <TouchableOpacity
              onPress={() => setShowSummary(false)}
              style={{
                backgroundColor: PRIMARY,
                borderRadius: 12,
                paddingVertical: 12,
                alignItems: "center",
                marginTop: 6,
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "700" }}>OK, SIP!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

function SectionGroup({
  title,
  right,
  icon,
  cardTitle,
  cardDesc,
  cta,
  action,
  heroColor,
}: {
  title: string;
  right?: string;
  icon: React.ReactNode;
  cardTitle: string;
  cardDesc: string;
  cta: string;
  action: string;
  heroColor: string;
}) {
  return (
    <View style={{ marginTop: 18 }}>
      <View
        style={{
          paddingHorizontal: 16,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <Text style={{ color: "#6B7280", fontWeight: "700", fontSize: 12 }}>{title}</Text>
        {right ? <Text style={{ color: "#6B7280", fontWeight: "600", fontSize: 12 }}>{right}</Text> : null}
      </View>

      <View
        style={{
          backgroundColor: "#fff",
          marginHorizontal: 16,
          borderRadius: 16,
          elevation: 3,
          overflow: "hidden",
        }}
      >
        <View style={{ backgroundColor: heroColor, height: 96 }} />

        <View style={{ padding: 16 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                backgroundColor: "#F5F8FF",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {icon}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 18, fontWeight: "700" }}>{cardTitle}</Text>
              <Text style={{ marginTop: 6, color: "#6B7280", fontSize: 13 }}>{cardDesc}</Text>
            </View>
          </View>

          <View style={{ marginTop: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: "#D1D5DB",
                borderRadius: 18,
                paddingVertical: 8,
                paddingHorizontal: 20,
              }}
            >
              <Text style={{ fontWeight: "700", color: "#4B5563" }}>{cta}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: PRIMARY,
                borderRadius: 18,
                paddingVertical: 8,
                paddingHorizontal: 18,
              }}
            >
              <Text style={{ fontWeight: "700", color: PRIMARY }}>{action}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

function Wave() {
  return (
    <View
      pointerEvents="none"
      style={{
        marginTop: 12,
        marginBottom: -4,
        height: 22,
        overflow: "hidden",
        paddingHorizontal: 12,
      }}
    >
      <View
        style={{
          borderTopWidth: 1,
          borderColor: "#E5E7EB",
          borderStyle: "dashed",
          width: "100%",
          height: 18,
          borderRadius: 999,
        }}
      />
    </View>
  );
}
