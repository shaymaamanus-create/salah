import  { useState } from "react";
import { Text, StyleSheet, Pressable } from "react-native";
import colors from "../config/colors";

function Counter({ number, style }) {
  const [count, setCount] = useState(number);

  const onPress = () => {
    if (count >= 1) {
      setCount(count - 1);
    }
  };

  return (
    <Pressable onPress={onPress} underlayColor={colors.secoundery}>
      {number && <Text style={styles.container}>{count}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 43,
    height:43,
    borderRadius: 21,
    fontSize: 18,
fontWeight:"bold",
    color: colors.white,
    backgroundColor: colors.secoundery,
    textAlign: "center",
    textAlignVertical: "center",
  },
});
export default Counter