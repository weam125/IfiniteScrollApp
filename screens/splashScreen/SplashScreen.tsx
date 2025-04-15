import React, { useEffect, useState } from 'react';
import { View, Image } from 'react-native';
import styles from './styles';
const SplashScreen = ({navigation}) => {


  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Products');
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/beauty_hub_logo.png')} style={styles.image} resizeMode="contain" />
    </View>
  );
};

export default SplashScreen;