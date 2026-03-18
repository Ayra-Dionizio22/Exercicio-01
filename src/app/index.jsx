import { View, Text, Image, StyleSheet, StatusBar, TouchableOpacity, TextInput } from "react-native"

export default function App() {
    return (
        <View style={styles.container}>
            <StatusBar barStyle={"dark-content"} />

            <View style={styles.profileCard}>
                <Image
                    width={100}
                    height={100}
                    source={{
                        uri: "https://images.icon-icons.com/2429/PNG/512/figma_logo_icon_147289.png"
                    }}
                    style={styles.logo}
                />


                <TextInput style={styles.caixaText} placeholder="Email" />
                <TextInput style={styles.caixaText} placeholder="Senha" />

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.butonText}>Entrar</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#010101",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
        marginVertical: 24,
        paddingTop: 32,
        gap: 20,
    },

    logo: {
        width: 96,
        height: 96,
        backgroundColor: "#131313",
        borderRadius: 100,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#383838",
        marginBottom: 64,
    },

    profileCard: {
        width: "100%",
        backgroundColor: "#1b1b1b",
        borderRadius: 24,
        paddingVertical: 32,
        paddingHorizontal: 24,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#2a2a2a",
    },


    caixaText: {
        width: "100%",
        backgroundColor: "#c4c4c4",
        borderRadius: 20,
        padding: 15,
        gap: 14,
        borderWidth: 1,
        borderColor: "#2a2a2a",
        margin: 5,
    },

    button: {
        paddingHorizontal: 50,
        padding: 15,
        borderRadius: 35,
        backgroundColor: "#79485c",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 15,
    },

    butonText: {
        color: "#ffff",
        fontSize: 15,
        fontWeight: "600",
    },

})