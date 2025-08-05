import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { icons } from '../../helper/iconConstants';
import { hp, wp } from '../../helper/resonsive';

type CommonHeaderProps = {
  onHamburgerIconPress: () => void;
  handleLogoPress?: () => void
};

const CommonHeader: React.FC<CommonHeaderProps> = ({
  onHamburgerIconPress,
  handleLogoPress
}) => {

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleLogoPress} >
      <Image source={icons.logo} style={styles.logoStyle} />
      </TouchableOpacity>
      <TouchableOpacity onPress={onHamburgerIconPress}>
        <Image source={icons.hamburger} style={styles.hamburgerIconStyle} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: wp(16),
    paddingVertical: hp(13.5),
  },
  logoStyle: {
    height: hp(29),
    width: wp(59),
  },
  hamburgerIconStyle: {
    height: hp(24),
    width: wp(24),
  },
});

export default CommonHeader;
