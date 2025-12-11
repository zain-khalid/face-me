import { useSearchParams } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ResultsScreen() {
    const { data } = useSearchParams();
    let parsed: any = null;
    try {
        parsed = data ? JSON.parse(String(data)) : null;
    } catch (e) {
        parsed = null;
    }

    const r = parsed || {
        has_human: false,
        people_count: 0,
        age_range: "-",
        clothing_colors: [],
        fantasy_archetype: "-",
        observation_text: "No data",
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
            <Text style={styles.header}>Last face recognition results:</Text>

            <View style={styles.card}>
                <View style={styles.rowTop}>
                    <Text style={styles.cardTitle}>Average accuracy</Text>
                    <Text style={styles.accuracyText}>{r.accuracy ?? "97%"}</Text>
                </View>

                <View style={styles.metricsRow}>
                    <View style={styles.metricBoxPrimary}>
                        <Text style={styles.metricLabel}>AI Accuracy</Text>
                        <Text style={styles.metricValue}>{r.has_human ? "99%" : "-"}</Text>
                    </View>

                    <View style={styles.metricBox}>
                        <Text style={styles.metricLabel}>Sex</Text>
                        <Text style={styles.metricValue}>{r.sex ?? "-"}</Text>
                    </View>
                </View>

                <View style={styles.metricsRowSmall}>
                    <View style={styles.metricSmall}>
                        <Text style={styles.metricLabelSmall}>Estimated age</Text>
                        <Text style={styles.metricValueLarge}>{r.age_range ?? "-"}</Text>
                    </View>
                    <View style={styles.metricSmall}>
                        <Text style={styles.metricLabelSmall}>Nationality</Text>
                        <Text style={styles.metricValueLarge}>{r.nationality ?? "-"}</Text>
                    </View>
                </View>

                <View style={{ paddingTop: 12 }}>
                    <Text style={styles.checkNow}>Check now</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>AI Summary</Text>
            <View style={styles.summaryCard}>
                <Text style={styles.summaryTitle}>{r.fantasy_archetype ?? "-"}</Text>
                <Text style={styles.summaryText}>{r.observation_text ?? "-"}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#0b0d1a" },
    header: { color: "white", fontSize: 22, marginBottom: 12 },
    card: {
        backgroundColor: "#1a1a1f",
        borderRadius: 18,
        padding: 12,
        marginBottom: 18,
    },
    rowTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    cardTitle: { color: "#dfe6ff", fontSize: 16 },
    accuracyText: { color: "#7aa2ff", fontSize: 16, fontWeight: "700" },
    metricsRow: { flexDirection: "row", marginTop: 12 },
    metricBoxPrimary: { flex: 1, backgroundColor: "#6f78ff", borderRadius: 12, padding: 12, marginRight: 8 },
    metricBox: { flex: 1, backgroundColor: "#fff", borderRadius: 12, padding: 12, marginLeft: 8 },
    metricLabel: { color: "rgba(255,255,255,0.9)", fontSize: 12 },
    metricValue: { color: "white", fontSize: 18, fontWeight: "700", marginTop: 6 },
    metricsRowSmall: { flexDirection: "row", marginTop: 12 },
    metricSmall: { flex: 1, backgroundColor: "#fff", borderRadius: 12, padding: 12, marginRight: 8 },
    metricLabelSmall: { color: "#888", fontSize: 12 },
    metricValueLarge: { color: "#111", fontSize: 18, fontWeight: "700", marginTop: 6 },
    checkNow: {
        backgroundColor: "#7aa2ff",
        color: "white",
        textAlign: "center",
        paddingVertical: 12,
        borderRadius: 26,
        overflow: "hidden",
        fontWeight: "700",
    },
    sectionTitle: { color: "white", fontSize: 20, marginTop: 8, marginBottom: 8 },
    summaryCard: { backgroundColor: "#111214", borderRadius: 12, padding: 14 },
    summaryTitle: { color: "#ffdfb3", fontSize: 18, fontWeight: "700", marginBottom: 8 },
    summaryText: { color: "#c9d0df" },
});
