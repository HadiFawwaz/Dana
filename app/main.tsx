import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Image,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function RegisterScreen() {
  const navigation: any = useNavigation();
  const [phone, setPhone] = useState("");
  const [showWelcome, setShowWelcome] = useState(false);

  // VALIDASI NOMOR (TETAP)
  const isStartsWithZero = phone.startsWith("0");
  const isNotIndonesia = phone.length > 0 && !phone.startsWith("8");
  const isTooShort = phone.length > 0 && phone.length < 9;

  const isInvalid = isStartsWithZero || isNotIndonesia || isTooShort;

  let errorMessage = "";
  if (isStartsWithZero) {
    errorMessage = "Untuk +62, nomor tidak perlu diawali 0";
  } else if (isNotIndonesia) {
    errorMessage = "Nomor Indonesia harus diawali angka 8";
  } else if (isTooShort) {
    errorMessage = "Nomor terlalu pendek";
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#0086E0" }}>
      <StatusBar style="light" />

      {/* LOGO */}
      <View style={{ alignItems: "center", marginTop: 60 }}>
        <Image
          source={require("../assets/images/images-removebg-preview.png")}
          style={{ width: 150, height: 60 }}
        />
      </View>

      {/* CONTENT */}
      <View style={{ paddingHorizontal: 24, marginTop: 40 }}>
        <Text
          style={{
            color: "#fff",
            fontSize: 20,
            fontWeight: "600",
            marginBottom: 32,
          }}>
          Enter your mobile number to continue
        </Text>

        {/* LABEL */}
        <View style={{ flexDirection: "row", marginBottom: 8 }}>
          <Text style={{ color: "#fff", flex: 1 }}>Country</Text>
          <Text style={{ color: "#fff", flex: 3 }}>Number</Text>
        </View>

        {/* INPUT */}
        <View style={{ flexDirection: "row", gap: 12 }}>
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              paddingHorizontal: 12,
              justifyContent: "center",
              flexDirection: "row",
              alignItems: "center",
              flex: 1,
              height: 52,
            }}>
            <Text style={{ fontSize: 18 }}>🇮🇩</Text>
            <Text style={{ marginLeft: 6, fontWeight: "600" }}>+62</Text>
          </View>

          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              flex: 3,
              height: 52,
              justifyContent: "center",
              paddingHorizontal: 12,
              borderWidth: isInvalid ? 1 : 0,
              borderColor: isInvalid ? "#FF5A5A" : "transparent",
            }}>
            <TextInput
              placeholder="812xxxxxxx"
              keyboardType="number-pad"
              value={phone}
              onChangeText={(text) => setPhone(text.replace(/[^0-9]/g, ""))}
              style={{
                fontSize: 16,
                color: isInvalid ? "#FF5A5A" : "#000",
              }}
            />
          </View>
        </View>

        {/* ERROR */}
        {errorMessage !== "" && (
          <Text
            style={{
              color: "#FFE3E3",
              fontSize: 12,
              marginTop: 8,
            }}>
            {errorMessage}
          </Text>
        )}

        {/* INFO */}
        <Text
          style={{
            color: "#EAF8FF",
            fontSize: 13,
            marginTop: 24,
            lineHeight: 18,
          }}>
          We'll be using this mobile number as your ID & to secure your account.
        </Text>
      </View>

      {/* BUTTON */}
      <View style={{ padding: 24, marginTop: "auto" }}>
        
        <TouchableOpacity
          disabled={phone.length === 0 || isInvalid}
          onPress={() => setShowWelcome(true)}
          style={{
            backgroundColor:
              phone.length === 0 || isInvalid ? "#D9D9D9" : "#fff",
            height: 52,
            borderRadius: 14,
            justifyContent: "center",
            alignItems: "center",
          }}>
          <Text
            style={{
              fontWeight: "600",
              color: phone.length === 0 || isInvalid ? "#999" : "#00AEEF",
            }}>
            CONTINUE
          </Text>
        </TouchableOpacity>
      </View>

      {/* MODAL WELCOME */}
      <Modal transparent visible={showWelcome}>
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.4)",
            justifyContent: "flex-end",
          }}>
          <View
            style={{
              backgroundColor: "#fff",
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              padding: 24,
            }}>
            <Image
              source={require("../assets/images/download__12_-removebg-preview.png")}
              style={{
                width: 160,
                height: 160,
                alignSelf: "center",
              }}
            />

            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                textAlign: "center",
              }}>
              Halo, seneng deh kamu di sini!
            </Text>

            <View style={{ flexDirection: "row", gap: 12, marginTop: 16 }}>
              <TouchableOpacity
                onPress={() => setShowWelcome(false)}
                style={{
                  flex: 1,
                  borderWidth: 1,
                  borderColor: "#00AEEF",
                  borderRadius: 12,
                  height: 48,
                  justifyContent: "center",
                  alignItems: "center",
                }}>
                <Text style={{ color: "#00AEEF" }}>BATAL</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowWelcome(false);
                  navigation.navigate("Otp1", { phone });
                }}
                style={{
                  flex: 1,
                  backgroundColor: "#00AEEF",
                  borderRadius: 12,
                  height: 48,
                  justifyContent: "center",
                  alignItems: "center",
                }}>
                <Text style={{ color: "#fff" }}>LANJUTKAN</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
