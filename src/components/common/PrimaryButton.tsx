import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { fontSize, hp, wp } from '../../helper/resonsive';

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
};

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ onPress, title }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.titleText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    width: wp(72),
    height: hp(18),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  titleText: {
    color: 'black',
    fontSize: fontSize(10),
    fontWeight: '500',
  },
});

export default PrimaryButton;
