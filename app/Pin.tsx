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

export default function Pin() {
  const navigation: any = useNavigation();
  const inputRef = useRef<TextInput>(null);

  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [locked, setLocked] = useState(false);

  // ✅ fokus aman pas screen siap
  useEffect(() => {
    const t = setTimeout(() => {
      inputRef.current?.focus();
    }, 400);

    return () => clearTimeout(t);
  }, []);

  // ✅ transisi smooth
  useEffect(() => {
    if (pin.length === 6 && !locked) {
      setLocked(true);

      setTimeout(() => {
        navigation.navigate("ConfirmPin");
      }, 700);
    }
  }, [pin]);

  return (
    <Pressable
      style={{ flex: 1, backgroundColor: "#4A90E2" }}
      onPress={() => inputRef.current?.focus()}
    >
      <StatusBar style="light" />

      {/* HEADER */}
      <View style={{ marginTop: 80, alignItems: "center" }}>
        <Text style={{ color: "#fff", fontSize: 20, fontWeight: "700" }}>
          Masukkan PIN baru kamu
        </Text>
        <Text style={{ color: "#EAF8FF", marginTop: 12 }}>
          Hindari PIN dengan tanggal lahir
        </Text>
      </View>

      {/* BULATAN */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 40,
        }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const filled = pin.length > i;
          const active = pin.length === i;

          return (
            <View
              key={i}
              style={{
                width: 14,
                height: 14,
                borderRadius: 7,
                marginHorizontal: 8,
                borderWidth: active ? 3 : 2,
                borderColor: "#fff",
                backgroundColor: filled ? "#fff" : "transparent",
                opacity: filled || active ? 1 : 0.5,
              }}
            />
          );
        })}
      </View>

      {/* TAMPILKAN */}
      <View style={{ alignItems: "center", marginTop: 32 }}>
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
              paddingHorizontal: 22,
              paddingVertical: 6,
              borderRadius: 20,
            }}
          >
            {showPin ? "SEMBUNYIKAN" : "TAMPILKAN"}
          </Text>
        </TouchableOpacity>
      </View>

      {showPin && (
        <Text
          style={{
            marginTop: 16,
            color: "#fff",
            textAlign: "center",
            letterSpacing: 10,
            fontSize: 18,
            fontWeight: "600",
          }}
        >
          {pin}
        </Text>
      )}

      {/* INPUT ASLI */}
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
