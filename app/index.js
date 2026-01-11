import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import ProductList from './../components/ProductList';

export default function App() {
  return (
    <SafeAreaView style={styles.appContainer}>
      <StatusBar barStyle="light-content" />
      <ProductList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
});
