import { Camera } from "expo-camera";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CameraScreen() {
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [isBusy, setIsBusy] = useState(false);
    const cameraRef = useRef<Camera | null>(null);
    const router = useRouter();

    useEffect(() => {
        (async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === "granted");
        })();
    }, []);

    async function takeAndUpload() {
        if (!cameraRef.current || isBusy) return;
        try {
            setIsBusy(true);
            const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
            if (!photo || !photo.uri) throw new Error("No photo captured");

            const form = new FormData();
            // use jpg for captured photo
            form.append("image", {
                uri: photo.uri,
                name: "capture.jpg",
                type: "image/jpeg",
            } as any);

            const res = await fetch("http://127.0.0.1:8000/analyze-image", {
                method: "POST",
                headers: {
                    accept: "application/json"
                },
                body: form,
            });

            if (!res.ok) {
                const text = await res.text();
                throw new Error(`Server error: ${res.status} ${text}`);
            }

            const json = await res.json();

            // Navigate to results screen passing data as encoded query param
            router.push({ pathname: "/results", params: { data: JSON.stringify(json) } });
        } catch (err: any) {
            Alert.alert("Upload failed", err?.message || String(err));
        } finally {
            setIsBusy(false);
        }
    }

    if (hasPermission === null) {
        return (
            <View style={styles.center}>
                <Text>Requesting camera permission...</Text>
            </View>
        );
    }

    if (hasPermission === false) {
        return (
            <View style={styles.center}>
                <Text>No access to camera. Please allow camera permissions.</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Camera style={styles.camera} ref={cameraRef} ratio="4:3">
                <View style={styles.cameraTop} />
            </Camera>

            <View style={styles.controls}>
                <TouchableOpacity style={styles.captureButton} onPress={takeAndUpload} disabled={isBusy}>
                    {isBusy ? <ActivityIndicator color="#fff" /> : <Text style={styles.captureText}>Scan</Text>}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "black" },
    center: { flex: 1, alignItems: "center", justifyContent: "center" },
    camera: { flex: 1 },
    cameraTop: { flex: 1 },
    controls: { padding: 24, alignItems: "center" },
    captureButton: {
        backgroundColor: "#6e7aff",
        width: 140,
        height: 56,
        borderRadius: 28,
        alignItems: "center",
        justifyContent: "center",
    },
    captureText: { color: "white", fontWeight: "700", fontSize: 16 },
});
