//import liraries
import React, { useEffect, useState } from 'react';
import {  StyleSheet, SafeAreaView, ScrollView, Image } from 'react-native';
import { CommonHeader } from '../components';

// create a component
const ProductDetailscreen = ({navigation, route}:any) => {

    const [productDetails, setproductDetails] = useState(null)

    const fetchProductDetails = async () => {
        fetch(`https://fakestoreapi.com/products/${route?.params?.productId}`)
  .then(response => response.json())
  .then(data => setproductDetails(data));
    }

    useEffect(() => {
        fetchProductDetails()
    },[])

    return (
        <SafeAreaView>
            <CommonHeader onHamburgerIconPress={() => {}} handleLogoPress={() => navigation.goBack()} />
            <ScrollView>
                {productDetails?.image && <Image source={{uri: productDetails?.image}} style={{height: 400, width: '90%', alignSelf: 'center'}} />}
            </ScrollView>
        </SafeAreaView>
    );
};

// define your styles
const styles = StyleSheet.create({
    container: {
    },
});

//make this component available to the app
export default ProductDetailscreen;
