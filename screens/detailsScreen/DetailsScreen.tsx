import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  UIManager,
  findNodeHandle,
} from 'react-native';
import styles from './styles';
import { useAppTheme } from '../../context/themeContext';
import { useTranslation } from 'react-i18next';

const DetailsScreen = ({ route }) => {
  const { item } = route.params;
  const [showReviews, setShowReviews] = useState(false);
  const scrollViewRef = useRef(null);
  const reviewsRef = useRef(null);

  const { theme } = useAppTheme();
  const { t } = useTranslation();

  const handleToggleReviews = () => {
    const willShow = !showReviews;
    setShowReviews(willShow);

    if (!showReviews) {
      setTimeout(() => {
        if (reviewsRef.current && scrollViewRef.current) {
          const nodeHandle = findNodeHandle(reviewsRef.current);
          if (nodeHandle) {
            UIManager.measureLayout(
              nodeHandle,
              findNodeHandle(scrollViewRef.current),
              () => console.warn('Could not measure layout'),
              (x, y) => {
                scrollViewRef.current.scrollTo({ y, animated: true });
              }
            );
          }
        }
      }, 100);
    }
  };

  return (
    <ScrollView
      ref={scrollViewRef}
      contentContainerStyle={[styles.detailContainer, { backgroundColor: theme.background }]}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.detailImage} />
      <Text style={[styles.detailTitle, { color: theme.text }]}>{item.title}</Text>

      <View style={styles.detailSection}>
        <Text style={[styles.detailLabel, { color: theme.text }]}>{t('description')}:</Text>
        <Text style={[styles.detailText, { color: theme.description }]}>{item.description}</Text>

        <Text style={[styles.detailLabel, { color: theme.text }]}>
          {t('brand')}: <Text style={[styles.detailText, { color: theme.description }]}>{item.brand}</Text>
        </Text>
        <Text style={[styles.detailLabel, { color: theme.text }]}>
          {t('category')}: <Text style={[styles.detailText, { color: theme.description }]}>{item.category}</Text>
        </Text>
        <Text style={[styles.detailLabel, { color: theme.text }]}>
          {t('discount')}: <Text style={[styles.detailText, { color: theme.description }]}>{item.discountPercentage}%</Text>
        </Text>
        <Text style={[styles.detailLabel, { color: theme.text }]}>
          {t('stock')}: <Text style={[styles.detailText, { color: theme.description }]}>{item.stock}</Text>
        </Text>
        <Text style={[styles.detailLabel, { color: theme.text }]}>
          {t('sku')}: <Text style={[styles.detailText, { color: theme.description }]}>{item.sku}</Text>
        </Text>
        <Text style={[styles.detailLabel, { color: theme.text }]}>
          {t('dimensions')}: <Text style={[styles.detailText, { color: theme.description }]}>{item.dimensions.width}×{item.dimensions.height}</Text>
        </Text>
        <Text style={[styles.detailLabel, { color: theme.text }]}>
          {t('warranty')}: <Text style={[styles.detailText, { color: theme.description }]}>{item.warrantyInformation}</Text>
        </Text>
        <Text style={[styles.detailLabel, { color: theme.text }]}>
          {t('shipping')}: <Text style={[styles.detailText, { color: theme.description }]}>{item.shippingInformation}</Text>
        </Text>
        <Text style={[styles.detailLabel, { color: theme.text }]}>
          {t('return')}: <Text style={[styles.detailText, { color: theme.description }]}>{item.returnPolicy}</Text>
        </Text>
        <Text style={[styles.detailLabel, { color: theme.text }]}>
          {t('min_order')}: <Text style={[styles.detailText, { color: theme.description }]}>{item.minimumOrderQuantity}</Text>
        </Text>
      </View>

      <View style={styles.detailSection}>
        <Text style={[styles.detailLabel, { color: theme.text }]}>{t('price')}:</Text>
        <Text style={[styles.price, { color: theme.text }]}>${item.price}</Text>
      </View>

      <View style={styles.detailSection}>
        <Text style={[styles.detailLabel, { color: theme.text }]}>{t('rating')}:</Text>
        <View style={styles.ratingRow}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Text
              key={i}
              style={{
                color: i < Math.round(item.rating) ? '#FFD700' : '#888',
              }}
            >
              ★
            </Text>
          ))}
          <Text style={[styles.detailText, { color: theme.description }]}>({item.rating})</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.toggleButton, { backgroundColor: theme.primary }]}
        onPress={handleToggleReviews}
      >
        <Text style={styles.toggleButtonText}>
          {showReviews ? t('hide_reviews') : t('show_reviews')}
        </Text>
      </TouchableOpacity>

      {showReviews && item.reviews && (
        <View ref={reviewsRef} style={styles.reviewsSection}>
          <Text style={[styles.detailLabel, { color: theme.text }]}>{t('customer_reviews')}:</Text>
          {item.reviews.map((review, index) => (
            <View key={index} style={{ marginBottom: 12 }}>
              <Text style={[styles.detailLabel, { color: theme.text }]}>
                {t('reviewer')}: <Text style={[styles.detailText, { color: theme.description }]}>{review.reviewerName}</Text>
              </Text>
              <Text style={[styles.detailLabel, { color: theme.text }]}>
                {t('comment')}: <Text style={[styles.detailText, { color: theme.description }]}>{review.comment}</Text>
              </Text>
              <Text style={[styles.detailLabel, { color: theme.text }]}>
                {t('rating')}: <Text style={[styles.detailText, { color: theme.description }]}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Text
                      key={i}
                      style={{
                        color: i < Math.round(review.rating) ? '#FFD700' : '#888',
                      }}
                    >
                      ★
                    </Text>
                  ))}{' '}
                  ({review.rating})
                </Text>
              </Text>
              <Text style={[styles.detailLabel, { color: theme.text }]}>
                {t('date')}: <Text style={[styles.detailText, { color: theme.description }]}>
                  {new Date(review.date).toLocaleDateString()}
                </Text>
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

export default DetailsScreen;
