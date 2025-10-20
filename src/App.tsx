import {StyleSheet} from "react-native";
import {GameProvider} from "./components/GameContext";
import {AppScreen} from "./components/AppScreen";

export default function App() {
  return (
   <GameProvider>
     <AppScreen/>
   </GameProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
