import { StyleSheet } from "react-native";
import { fontSize, hp, wp } from "../helper/resonsive";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    ecplreSection: {
        flexDirection: 'row',
        paddingHorizontal: wp(16),
        marginTop: hp(12),
        gap: wp(12)
    },
    newArrivalSection: {
        marginTop: hp(28)
    },
    newArrivalCard: {
        margin: hp(8),
        gap: hp(8)
    },
    newArrivalImage:{
        height: hp(166),
        width: hp(166),
        borderRadius: 12,
        overflow: 'hidden'
    },
    newArrivalTitle: {
        color: '#3C4242',
        fontSize: fontSize(16),
        maxWidth:hp(166),
        fontWeight: '700'

    }
});