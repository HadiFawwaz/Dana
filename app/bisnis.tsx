import { useRouter } from "expo-router";
import { QrCode, Store, TrendingUp } from "lucide-react-native";
import type { ReactNode } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const PRIMARY = "#0D4FA8";

export default function Bisnis() {
  const router = useRouter();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F6F7FB" }}
      showsVerticalScrollIndicator={false}>
      {/* Blue header with tabs */}
      <View
        style={{
          backgroundColor: PRIMARY,
          paddingTop: 42,
          paddingBottom: 18,
          paddingHorizontal: 16,
        }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            gap: 12,
            marginBottom: 18,
          }}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => router.push("/(tabs)/account")}
            style={{
              paddingHorizontal: 18,
              paddingVertical: 10,
              borderRadius: 14,
              backgroundColor: "rgba(255,255,255,0.25)",
            }}>
            <Text style={{ color: "#E5ECFF", fontWeight: "800" }}>
              Personal
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.9}
            style={{
              paddingHorizontal: 18,
              paddingVertical: 10,
              borderRadius: 14,
              backgroundColor: "#fff",
            }}>
            <Text style={{ color: PRIMARY, fontWeight: "800" }}>Bisnis</Text>
          </TouchableOpacity>
        </View>
        <Text style={{ color: "#E5ECFF", fontSize: 13 }}>
          Daftar DANA Bisnis yuk!
        </Text>
        <Text
          style={{
            color: "#fff",
            fontSize: 20,
            fontWeight: "800",
            marginTop: 4,
          }}>
          Atur bisnis lebih praktis dengan beragam layanan digital
        </Text>
      </View>

      {/* Benefits card */}
      <View
        style={{
          backgroundColor: "#fff",
          marginHorizontal: 12,
          marginTop: -12,
          borderRadius: 16,
          elevation: 3,
          padding: 16,
          gap: 12,
        }}>
        <Text style={{ fontSize: 16, fontWeight: "800", color: "#0F172A" }}>
          Nikmati keuntungannya!
        </Text>
        <Benefit
          title="Tumbuh bersama DANA Bisnis"
          desc="Dapat lebih banyak pelanggan dengan layanan keuangan digital"
          icon={<Store size={20} color="#2563EB" />}
        />
        <Benefit
          title="Makin berkembang, makin untung"
          desc="Naik tingkat untuk dapat keuntungan di tiap level Perjalanan Bisnis"
          icon={<TrendingUp size={20} color="#2563EB" />}
        />
        <Benefit
          title="Dapat QRIS bisnis"
          desc="Gunakan kode QRIS untuk pembayaran yang cepat dan fleksibel"
          icon={<QrCode size={20} color="#2563EB" />}
        />

        <TouchableOpacity
          style={{
            marginTop: 6,
            backgroundColor: "#0B60D9",
            borderRadius: 12,
            paddingVertical: 12,
            alignItems: "center",
          }}>
          <Text style={{ color: "#fff", fontWeight: "800", fontSize: 15 }}>
            DAFTAR SEKARANG
          </Text>
        </TouchableOpacity>
      </View>

      {/* Merchant badge section */}
      <View
        style={{
          backgroundColor: "#fff",
          marginHorizontal: 12,
          marginTop: 14,
          borderRadius: 16,
          elevation: 2,
          padding: 16,
          alignItems: "center",
          gap: 12,
        }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "800",
            color: "#0F172A",
            textAlign: "center",
          }}>
          Jadi merchant unggulan di Perjalanan Bisnis!
        </Text>
        <View
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            backgroundColor: "#E8F1FF",
            alignItems: "center",
            justifyContent: "center",
          }}>
          <Store size={56} color="#2563EB" />
        </View>
      </View>

      <View style={{ height: 28 }} />
    </ScrollView>
  );
}

function Benefit({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: ReactNode;
}) {
  return (
    <View style={{ flexDirection: "row", gap: 10 }}>
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: "#EAF2FF",
          alignItems: "center",
          justifyContent: "center",
        }}>
        {icon}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 14, fontWeight: "800", color: "#0F172A" }}>
          {title}
        </Text>
        <Text style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>
          {desc}
        </Text>
      </View>
    </View>
  );
}
