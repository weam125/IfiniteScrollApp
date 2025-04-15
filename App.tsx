import * as React from 'react';
import { I18nManager } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/homeScreen/HomeScreen';
import SplashScreen from './screens/splashScreen/SplashScreen';
import DetailsScreen from './screens/detailsScreen/DetailsScreen';
import { ThemeProvider, useAppTheme } from './context/themeContext';
import './src/i18n';
import { useTranslation, I18nextProvider } from 'react-i18next';
import i18n from './src/i18n';

const Stack = createNativeStackNavigator();

const AppContent = () => {
  const { theme } = useAppTheme();
  const { t, i18n } = useTranslation();

  // Optional: update layout direction when language changes
  React.useEffect(() => {
    const isArabic = i18n.language === 'ar';
    if (I18nManager.isRTL !== isArabic) {
      I18nManager.forceRTL(isArabic);
    }
  }, [i18n.language]);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTitleStyle: { color: theme.text, fontWeight: 'bold', fontSize: 25 },
          headerTintColor: theme.text,
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ title: t('welcome'), headerShown: false }}
        />
        <Stack.Screen
          name="Products"
          component={HomeScreen}
          options={{
            title: t('products'),
            headerBackVisible: false,
            headerTitleAlign: 'center',
          }}
        />
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: t('details') }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const App = () => (
  <ThemeProvider>
    <I18nextProvider i18n={i18n}>
      <AppContent />
    </I18nextProvider>
  </ThemeProvider>
);

export default App;
