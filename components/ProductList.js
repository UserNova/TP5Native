import { useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

/* ===== Données ===== */
const productsToDisplay = [
  { id: 'P01', name: 'Smartphone Nova X', price: 499 },
  { id: 'P02', name: 'Laptop Pro 15"', price: 1199 },
  { id: 'P03', name: 'Casque Bluetooth AirSound', price: 149 },
  { id: 'P04', name: 'Montre Connectée FitTrack', price: 199 },
  { id: 'P05', name: 'Clavier Mécanique MX Blue', price: 89 },
  { id: 'P06', name: 'Souris Gamer LaserX', price: 59 },
  { id: 'P07', name: 'Écran 27" UltraHD', price: 349 },
  { id: 'P08', name: 'Disque SSD 1 To', price: 129 },
  { id: 'P09', name: 'Routeur WiFi 6', price: 179 },
  { id: 'P10', name: 'Casque VR Immersion', price: 399 },
];

/* ===== Item ===== */
function ProductItem({ name, price }) {
  const isExpensive = price > 500;

  return (
    <View style={styles.itemContainer}>
      <Text style={styles.itemName}>{name}</Text>
      <Text
        style={[
          styles.itemPrice,
          isExpensive && styles.expensivePrice,
        ]}
      >
        {price} €
      </Text>
    </View>
  );
}

/* ===== Liste ===== */
export default function ProductList() {
  const [searchText, setSearchText] = useState('');

  const filteredProducts = productsToDisplay.filter((product) =>
    product.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderProductItem = ({ item, index }) => (
    <ProductItem
      name={`${index + 1}. ${item.name}`}
      price={item.price}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Bonjour RANIA voici le Catalogue TechMarket</Text>
      <Text style={styles.subHeaderText}>
        Recherchez un produit technologique
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="🔍 Rechercher un produit..."
        placeholderTextColor="#94A3B8"
        value={searchText}
        onChangeText={setSearchText}
      />

      <FlatList
        data={filteredProducts}
        renderItem={renderProductItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

/* ===== Styles ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  headerText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#F8FAFC',
    textAlign: 'center',
  },
  subHeaderText: {
    fontSize: 14,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#1E293B',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#F8FAFC',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  itemContainer: {
    backgroundColor: '#1E293B',
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 16,
    color: '#F8FAFC',
    flex: 1,
    marginRight: 10,
  },
  itemPrice: {
    fontSize: 16,
    color: '#38BDF8',
    fontWeight: 'bold',
  },
  expensivePrice: {
    color: '#F87171', // rouge pour produits chers
  },
});
