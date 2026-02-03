import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useNavigation } from "@react-navigation/native";

export default function ConfirmPin() {
  const navigation: any = useNavigation();
  const inputRef = useRef<TextInput>(null);

  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [done, setDone] = useState(false);

  // ✅ fokus stabil
  useEffect(() => {
    const t = setTimeout(() => {
      inputRef.current?.focus();
    }, 400);

    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (pin.length === 6 && !done) {
      setDone(true);

      setTimeout(() => {
        navigation.navigate("SelamatDatang");
      }, 1000);
    }
  }, [pin]);

  return (
    <Pressable
      style={{ flex: 1, backgroundColor: "#4A90E2" }}
      onPress={() => inputRef.current?.focus()}
    >
      <StatusBar style="light" />

      <View style={{ marginTop: 80, alignItems: "center" }}>
        <Text style={{ color: "#fff", fontSize: 20, fontWeight: "700" }}>
          Konfirmasi PIN
        </Text>
        <Text style={{ color: "#EAF8FF", marginTop: 12 }}>
          Masukkan kembali PIN kamu
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 40,
          gap: 14,
        }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <View
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              borderWidth: 2,
              borderColor: "#fff",
              backgroundColor: pin.length > i ? "#fff" : "transparent",
              opacity: pin.length >= i ? 1 : 0.5,
            }}
          />
        ))}
      </View>

      {showPin && (
        <Text
          style={{
            color: "#fff",
            textAlign: "center",
            marginTop: 16,
            fontSize: 18,
            letterSpacing: 8,
            fontWeight: "600",
          }}
        >
          {pin}
        </Text>
      )}

      <View style={{ alignItems: "center", marginTop: 24 }}>
        <TouchableOpacity
          onPress={() => {
            setShowPin(!showPin);
            inputRef.current?.focus();
          }}
        >
          <Text
            style={{
              color: "#fff",
              borderWidth: 1,
              borderColor: "#fff",
              paddingHorizontal: 20,
              paddingVertical: 6,
              borderRadius: 20,
            }}
          >
            {showPin ? "SEMBUNYIKAN" : "TAMPILKAN"}
          </Text>
        </TouchableOpacity>
      </View>

      <TextInput
        ref={inputRef}
        keyboardType="number-pad"
        maxLength={6}
        value={pin}
        onChangeText={(t) => setPin(t.replace(/[^0-9]/g, ""))}
        style={{
          position: "absolute",
          opacity: 0,
          width: 1,
          height: 1,
        }}
      />
    </Pressable>
  );
}
