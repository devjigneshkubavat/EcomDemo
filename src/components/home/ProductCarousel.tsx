import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ImageBackground,
  TouchableOpacity,
  Image,
} from 'react-native';
import HomeCarouselItem from './HomeCarouselItem';
import { icons } from '../../helper/iconConstants';
import { fontSize, hp, wp } from '../../helper/resonsive';
import PrimaryButton from '../common/PrimaryButton';

type ProductCarouselProps = {};

const ProductCarousel: React.FC<ProductCarouselProps> = ({}) => {
  const renderCarouselItem = ({
    item,
    index,
  }: {
    item: any;
    index: number;
  }) => {
    return <HomeCarouselItem />;
  };

  return (
    <View style={styles.container}>
      {/* <FlatList
        data={[1, 2, 3]}
        renderItem={renderCarouselItem}
        keyExtractor={(_, index) => index?.toString()}
        pagingEnabled={true}
        horizontal={true}
      /> */}
      <ImageBackground source={icons.carouselItem} style={styles.itemContainer}>
        <TouchableOpacity>
          <Image source={icons.chevronLeft} style={styles.leftIcon} />
        </TouchableOpacity>
        <View style={styles.contentContainer}>
          <Text style={styles.categoryText} >Tshirt / Tops</Text>
          <Text style={styles.categoryText1} >{'Summer\nValue Pack'}</Text>
          <Text style={styles.categoryText2} >cool / colorful / comfy</Text>
          <PrimaryButton title='shop now' onPress={() => {}} />
        </View>
        <TouchableOpacity>
          <Image source={icons.chevronRight} style={styles.leftIcon} />
        </TouchableOpacity>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
  },
  itemContainer: {
    height: hp(194),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  leftIcon: {
    height: hp(12),
    width: wp(6),
    marginTop: hp(76),
  },
  contentContainer: {
    flex: 1,
    paddingLeft: wp(36),
    justifyContent: 'center',
    gap: hp(10)
  },
  categoryText: {
    color: 'white',
    fontWeight: '500',
    fontSize: fontSize(12)
  },
  categoryText1: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: fontSize(30)
  },
  categoryText2: {
    color: 'white',
    fontWeight: '500',
    fontSize: fontSize(12)
  },
});

export default ProductCarousel;
