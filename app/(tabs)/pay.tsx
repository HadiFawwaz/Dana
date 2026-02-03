import {
  CameraView,
  useCameraPermissions,
  type BarcodeScanningResult,
} from "expo-camera";
import { Flashlight, FlashlightOff } from "lucide-react-native";
import * as Clipboard from "expo-clipboard";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Pay() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView | null>(null);
  const [torch, setTorch] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  useEffect(() => {
    if (!permission) requestPermission();
  }, [permission, requestPermission]);

  const handleBarCodeScanned = async ({ data }: BarcodeScanningResult) => {
    setScanned(true);
    setResult(data);

    const isUrl = /^https?:\/\//i.test(data) || /^dana:\/\//i.test(data);
    const resetScan = () => {
      setScanned(false);
      setResult(null);
    };

    if (isUrl) {
      Alert.alert("Buka tautan?", data, [
        { text: "Batal", style: "cancel", onPress: resetScan },
        {
          text: "Buka",
          onPress: async () => {
            try {
              await Linking.openURL(data);
            } finally {
              resetScan();
            }
          },
        },
      ]);
      return;
    }

    Alert.alert(
      "Kode Terbaca",
      data,
      [
        {
          text: "Salin",
          onPress: async () => {
            await Clipboard.setStringAsync(data);
            resetScan();
          },
        },
        { text: "Scan lagi", onPress: resetScan, style: "cancel" },
      ],
      { cancelable: true }
    );
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3F8CE2" />
        <Text style={styles.text}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Camera permission denied.</Text>
        <Text style={styles.sub}>Please enable camera access in Settings.</Text>
        <TouchableOpacity style={styles.scanBtn} onPress={requestPermission}>
          <Text style={{ color: "#3F8CE2", fontWeight: "700" }}>
            Grant permission
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <CameraView
        ref={(ref) => {
          cameraRef.current = ref;
        }}
        style={{ flex: 1 }}
        facing="back"
        enableTorch={torch}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      />

      <View style={styles.overlay}>
        <View style={styles.frame} />
        <View style={styles.bottom}>
          <TouchableOpacity
            onPress={() => setTorch((t) => !t)}
            style={styles.flashBtn}>
            {torch ? (
              <FlashlightOff size={22} color="#fff" />
            ) : (
              <Flashlight size={22} color="#fff" />
            )}
            <Text style={styles.flashText}>
              {torch ? "Flash Off" : "Flash On"}
            </Text>
          </TouchableOpacity>

          {scanned && (
            <TouchableOpacity
              style={styles.scanBtn}
              onPress={() => {
                setScanned(false);
                setResult(null);
              }}>
              <Text style={{ color: "#3F8CE2", fontWeight: "700" }}>
                Tap to scan again
              </Text>
            </TouchableOpacity>
          )}
          {result && <Text style={styles.result}>{result}</Text>}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  text: {
    color: "#111827",
    marginTop: 12,
    fontWeight: "600",
    fontSize: 14,
    textAlign: "center",
  },
  sub: { color: "#6B7280", marginTop: 6, fontSize: 12, textAlign: "center" },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "space-between",
    paddingVertical: 32,
  },
  frame: {
    marginHorizontal: 40,
    height: 240,
    borderColor: "#3F8CE2",
    borderWidth: 3,
    borderRadius: 18,
    top:'25%',
    backgroundColor: "rgba(0,0,0,0.12)",
  },
  bottom: {
    alignItems: "center",
    gap: 12,
  },
  flashBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  flashText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  scanBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  result: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 16,
    textAlign: "center",
  },
});
