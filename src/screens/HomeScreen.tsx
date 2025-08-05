import React, { Component, useEffect, useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, Image, ScrollView } from 'react-native';
import { styles } from './styles';
import { CommonHeader, ProductCarousel } from '../components';
import ExploreCard from '../components/home/ExploreCard';
import { icons } from '../helper/iconConstants';
import HomeSectionHeader from '../components/home/HomeSectionHeader';
import { Product } from '../types/home';
import { hp } from '../helper/resonsive';

const exploreData = [
    {
      title: 'Low price',
      feature: 'High\nCoziness',
      offer: 'UPTO 50% OFF',
      image: icons.explore1,
    },
    {
      title: 'Beyoung Presents',
      feature: 'Breezy\nSummer\nStyle',
      offer: 'UPTO 50% OFF',
      image: icons.explore2,
    },
  ];

const HomeScreen = ({navigation}:any) => {

    const [products, setProducts] = useState([])

  const fetchProducts = async () => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setProducts(data));
  };

  useEffect(() => {
    fetchProducts()
  },[])

  const onNewArrivalProductPress = (item: Product) => {
    navigation.navigate('ProductDetailscreen',{productId : item.id})
  }

  return (
    <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} bounces={false} > 
      <CommonHeader onHamburgerIconPress={() => {}} />
      <ProductCarousel />
      <View style={styles.ecplreSection}>
        {exploreData?.map((i, index) => (
          <ExploreCard key={index} data={i} srcImg={i.image} />
        ))}
      </View>
      <View style={styles.newArrivalSection} >
        <HomeSectionHeader title='New Arrival' />
        <View style={{flex:1, flexDirection: 'row', flexWrap: 'wrap',marginTop: hp(16)}} >
        {products?.slice(0,4)?.map((i:Product) => (
            <TouchableOpacity style={styles.newArrivalCard} onPress={() => onNewArrivalProductPress(i)} >
                <Image source={{uri: i.image}} style={styles.newArrivalImage} />
                <Text numberOfLines={1} style={styles.newArrivalTitle} >{i.title}</Text>
            </TouchableOpacity>
        ))}
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
