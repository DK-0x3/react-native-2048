import {StyleSheet, Text, View} from "react-native";
import {LinearGradient} from "expo-linear-gradient";
import {useGameContext} from "./GameContext";
import {colors, fontSizes, paddings} from "../constants";

/**
 * Панель с текущими очками и с рекордными очками.
 */
export const ScorePanel = () => {
    const { score, best } = useGameContext();

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={["#1a1f26", "#12161b"]}
                style={styles.background}
            />

            <View style={styles.section}>
                <Text style={styles.label}>SCORE</Text>
                <Text style={styles.value}>{score}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>BEST</Text>
                <Text style={styles.value}>{best}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
        borderRadius: 12,
        paddingHorizontal: paddings.p20,
        paddingVertical: paddings.p10,
        backgroundColor: colors.scorePanelBackground,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
        elevation: 8,
        overflow: "hidden",
        alignSelf: "center",
    },
    background: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 12,
    },
    section: {
        alignItems: "center",
        justifyContent: "center",
    },
    label: {
        color: colors.scorePanelLabel,
        fontSize: fontSizes.f14,
        fontWeight: 700,
        letterSpacing: 1,
        marginBottom: 4,
    },
    value: {
        color: colors.white,
        fontSize: fontSizes.f24,
        fontWeight: 800,
        textShadowColor: "rgba(0,0,0,0.3)",
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
});