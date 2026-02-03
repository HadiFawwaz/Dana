import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Image,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function Otp1() {
  const navigation: any = useNavigation();
  const route = useRoute<any>();
  const phone = route.params?.phone || "";

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [showVerify, setShowVerify] = useState(true);

  const handleChange = (text: string, index: number) => {
    const clean = text.replace(/[^0-9]/g, "");
    if (!clean) return;

    const newOtp = [...otp];
    newOtp[index] = clean[0];
    setOtp(newOtp);
  };

  // 🔥 AUTO PINDAH KE PIN
  useEffect(() => {
    const full = otp.every((d) => d !== "");
    if (full) {
      navigation.navigate("Pin");
    }
  }, [otp]);

  return (
    <View style={{ flex: 1, backgroundColor: "#4A90E2" }}>
      <StatusBar style="light" />

      {/* HEADER */}
      <View style={{ marginTop: 60, alignItems: "center" }}>
        <Text style={{ color: "#fff", fontSize: 20, fontWeight: "700" }}>
          Daftar Akun
        </Text>

        <Text style={{ color: "#EAF8FF", marginTop: 16 }}>
          Kode OTP telah terkirim ke
        </Text>

        <View
          style={{
            backgroundColor: "rgba(255,255,255,0.2)",
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 20,
            marginTop: 8,
          }}>
          <Text style={{ color: "#fff", fontWeight: "600" }}>
            🇮🇩 +62 {phone}
          </Text>
        </View>

        <Text style={{ color: "#EAF8FF", marginTop: 8 }}>
          via WhatsApp
        </Text>
      </View>

      {/* OTP */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 40,
          gap: 12,
        }}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            value={digit}
            keyboardType="number-pad"
            maxLength={1}
            onChangeText={(text) => handleChange(text, index)}
            style={{
              width: 56,
              height: 56,
              backgroundColor: "#fff",
              borderRadius: 12,
              textAlign: "center",
              fontSize: 20,
              fontWeight: "700",
            }}
          />
        ))}
      </View>

      {/* MODAL VERIFIKASI (tetap ada) */}
      <Modal transparent animationType="fade" visible={showVerify}>
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.4)",
            justifyContent: "center",
            alignItems: "center",
          }}>
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 20,
              padding: 24,
              width: "85%",
            }}>
            <Image
              source={require("../assets/images/download__13_-removebg-preview.png")}
              style={{
                width: 120,
                height: 120,
                alignSelf: "center",
                marginBottom: 12,
              }}
            />

            <Text style={{ fontSize: 18, fontWeight: "700", textAlign: "center" }}>
              Verifikasi lewat WhatsApp
            </Text>

            <Text
              style={{
                textAlign: "center",
                color: "#666",
                marginVertical: 12,
              }}>
              Pastikan nomornya terhubung dengan WhatsApp ya.
            </Text>

            <TouchableOpacity
              onPress={() => setShowVerify(false)}
              style={{
                backgroundColor: "#4A90E2",
                borderRadius: 12,
                height: 48,
                justifyContent: "center",
                alignItems: "center",
              }}>
              <Text style={{ color: "#fff", fontWeight: "600" }}>
                OK, LANJUT
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
