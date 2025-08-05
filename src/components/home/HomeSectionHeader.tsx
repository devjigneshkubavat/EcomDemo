//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { fontSize, hp, wp } from '../../helper/resonsive';

type HomeSectionHeaderProps = {
    title:string,

}

// create a component
const HomeSectionHeader: React.FC<HomeSectionHeaderProps> = ({title}) => {
  return (
    <View style={styles.container}>
      <View style={styles.bar} />
      <Text style={styles.sectionHeaderTitle}>{title}</Text>
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: wp(16),
    gap: wp(8),
  },
  bar: {
    height: hp(24),
    width: wp(4),
    backgroundColor: '#8A33FD',
    borderRadius: 10,
  },
  sectionHeaderTitle: {
    color: '#3C4242',
    fontWeight: '600',
    fontSize: fontSize(20),
  },
});

//make this component available to the app
export default HomeSectionHeader;
