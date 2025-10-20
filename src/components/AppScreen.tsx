import {View, Text, StyleSheet} from "react-native";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {colors, fonts, fontSizes, paddings} from "../constants";
import Board from "./Board";
import {ScorePanel} from "./ScorePanel";
import {NewGameButton} from "./NewGameButton";

/**
 * Главный экран приложения 2048.
 *
 * Отображает заголовок игры, панель счета, игровое поле и кнопку "New Game".
 * Использует `GestureHandlerRootView` для корректной работы жестов.
 *
 * @component
 * @returns {JSX.Element} Основной экран приложения.
 */
export const AppScreen = () => {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View style={styles.container}>

                <View style={styles.header}>
                    <Text style={styles.title}>2048</Text>
                    <ScorePanel />
                </View>

                <View style={styles.board}>
                    <Board />
                </View>

                <View>
                    <NewGameButton/>
                </View>

                <Text style={styles.copyright}>
                    c DK-0x3
                </Text>
            </View>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primary,
        padding: paddings.p16,
        paddingTop: paddings.p48,
        flexDirection: "column",
        justifyContent: "center",
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    board: {
        flex: 1,
        justifyContent: "center",
    },

    title: {
        fontSize: fontSizes.f64,
        fontWeight: 900,
        color: colors.textPrimary,
        fontFamily: fonts.bold,
    },

    copyright: {
        color: colors.copyright,
    }
});