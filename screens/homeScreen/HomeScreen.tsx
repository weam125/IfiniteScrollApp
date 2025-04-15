import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  I18nManager,
} from 'react-native';
import styles from './styles';
import { useAppTheme } from '../../context/themeContext';
import { useTranslation } from 'react-i18next';
import RNRestart from 'react-native-restart';
import AsyncStorage from '@react-native-async-storage/async-storage';
interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
}

const PAGE_SIZE = 25;

const HomeScreen = ({ navigation }) => {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [skip, setSkip] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const { theme, toggleTheme, mode } = useAppTheme();
  const { t, i18n } = useTranslation();

  const fetchData = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const res = await fetch(
        `https://dummyjson.com/products?limit=${PAGE_SIZE}&skip=${skip}`
      );
      const json = await res.json();
      setData((prev) => [...prev, ...json.products]);
      setSkip((prev) => prev + PAGE_SIZE);
      if (json.products.length < PAGE_SIZE) setHasMore(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [loading, skip, hasMore]);

  useEffect(() => {
    fetchData();
  }, []);

  const toggleLanguage = async () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
  
    await AsyncStorage.setItem('lang', newLang); // Save language
    i18n.changeLanguage(newLang); // Switch language
    I18nManager.forceRTL(newLang === 'ar'); // Flip layout
  
    RNRestart.restart(); // Restart app to apply direction change
  };

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.card }]}
      onPress={() => navigation.navigate('Details', { item })}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
      <View style={styles.info}>
        <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
        <Text style={[styles.description, { color: theme.description }]}>
          {item.description}
        </Text>

        <View style={styles.ratingRow}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Text
              key={i}
              style={{
                color: i < Math.round(item.rating) ? '#FFD700' : '#ccc',
              }}
            >
              ★
            </Text>
          ))}
        </View>

        <Text style={[styles.price, { color: theme.text }]}>${item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={toggleTheme}>
          <Text style={[styles.theme, { color: theme.text }]}>
            {t('switch_mode', { mode: mode === 'light' ? 'Dark' : 'Light' })}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleLanguage}>
          <Text style={[styles.theme, { color: theme.text }]}>
            {t('switch_lang')}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        onEndReached={fetchData}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? (
            <ActivityIndicator size="large" color={theme.primary} />
          ) : null
        }
      />
    </View>
  );
};

export default HomeScreen;
