import { boxStyles } from "@/styles/box-styles";
import { Cell } from "@/utilities/create-board";
import { FC } from "react";
import { Image, Pressable, Text } from "react-native";

const numberColors: any = {
    1: "#00A2FF",
    2: "#00B300",
    3: "#FFD500",
    4: "#FF8C00",
    5: "#FF3B3B",
    6: "#B80000"
};

interface BoxProps {
    cell: Cell;
    index1: number;
    index2: number;
    onPress: (r: number, c: number) => void;
    showAll: boolean;
}

export const Box: FC<BoxProps> = ({ cell, index1, index2, onPress, showAll }) => {

    const revealed = cell.revealed || showAll;

    const backgroundColor = revealed ? "#858889" : "#1bb5fc";

    return (
        <Pressable
            onPress={() => onPress(index1, index2)}
            style={[boxStyles.squareBox, { backgroundColor }]}>
            
            {revealed && cell.isBomb && (
                <Image
                    source={require("@/assets/images/bomb.png")}
                    style={{ width: 18, height: 18 }}
                />
            )}

            {revealed && !cell.isBomb && cell.adjacent > 0 && (
                <Text style={{ color: numberColors[cell.adjacent], fontWeight: "bold", fontSize: 12 }}>
                    {cell.adjacent}
                </Text>
            )}

        </Pressable>
    );
};
