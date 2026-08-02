import {View, ScrollView, StyleSheet, Text} from "react-native";

export default function Dashboard() {
    return (
        <ScrollView>
            <View style = {styles.container}>
                <Text style = {styles.title}>
                    TaskFlow
                </Text>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1f1f29",
        padding: 32
    },
    title: {
        fontSize: 24,
        fontWeight: "bold"
    },
    dateGridCell: {
        borderColor: "#e8e9ff",
        borderRadius: 8
    },
        
})