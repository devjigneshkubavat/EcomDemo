import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { icons } from '../../helper/iconConstants';
import { hp } from '../../helper/resonsive';

const HomeCarouselItem = () => {
    return (
        <ImageBackground source={icons.carouselItem} style={styles.container} >

        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        height: hp(194),
        width: '100%'          
    },
});

export default HomeCarouselItem;
