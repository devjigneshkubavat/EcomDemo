import React from 'react';
import { View, Text, StyleSheet, ImageBackground, ImageProps, TouchableOpacity } from 'react-native';
import { icons } from '../../helper/iconConstants';
import { fontSize, hp, wp } from '../../helper/resonsive';

type ExploreCardProps = {
    srcImg: any,
    data: any
}

const ExploreCard: React.FC<ExploreCardProps> = ({srcImg, data}) => {

    return (
        <ImageBackground style={styles.cardContainer} source={data.image}>
            <Text style={styles.titleText} >{data.title}</Text>
            <Text style={styles.featureText}>{data.feature}</Text>
            <Text style={styles.offerText}>{data.offer}</Text>
            <TouchableOpacity>
                <Text style={styles.linkText} >Explore Items</Text>
            </TouchableOpacity>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        height: hp(150),
        width: wp(165),
        borderRadius:12,
        overflow: 'hidden',
        paddingLeft: wp(8),
        justifyContent: 'center',
    },
    linkText:{
        fontSize: fontSize(10),
        color: 'white',
        fontWeight: '600',
        textDecorationLine: 'underline',
        marginTop: hp(8)
    },
    titleText: {
        fontSize: fontSize(10),
        color: 'white',
        fontWeight: '500',
    },
    featureText: {
        fontSize: fontSize(16),
        color: 'white',
        fontWeight: 'bold',
        marginTop: hp(14)
    },
    offerText:{
        fontSize: fontSize(8),
        color: 'white',
        fontWeight: '600',
        marginTop: hp(6)
    }

});

export default ExploreCard;
