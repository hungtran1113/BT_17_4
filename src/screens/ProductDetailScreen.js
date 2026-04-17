import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export const ProductDetailScreen = ({ navigation }) => {
  const [quantity, setQuantity] = useState(1);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          {/* Nút Back */}
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>{"<"}</Text>
          </TouchableOpacity>
          <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/415/415682.png' }} style={styles.productImage} resizeMode="contain" />
        </View>

        <View style={styles.infoSection}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Naturel Red Apple</Text>
            <TouchableOpacity><Text style={styles.heartIcon}>♡</Text></TouchableOpacity>
          </View>
          <Text style={styles.subtitle}>1kg, Price</Text>

          <View style={styles.priceRow}>
            <View style={styles.quantityControl}>
              <TouchableOpacity onPress={() => setQuantity(Math.max(1, quantity - 1))}>
                <Text style={styles.qtyBtn}>-</Text>
              </TouchableOpacity>
              <View style={styles.qtyBox}><Text style={styles.qtyText}>{quantity}</Text></View>
              <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                <Text style={[styles.qtyBtn, {color: '#53B175'}]}>+</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.price}>$4.99</Text>
          </View>

          <View style={styles.detailSection}>
            <View style={styles.accordionHeader}>
                <Text style={styles.sectionTitle}>Product Detail</Text>
                <Text>˅</Text>
            </View>
            <Text style={styles.description}>
              Apples Are Nutritious. Apples May Be Good For Weight Loss. Apples May Be Good For Your Heart. As Part Of A Healthful And Varied Diet.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.addToCartBtn}>
          <Text style={styles.addToCartText}>Add To Basket</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  imageContainer: { height: 300, backgroundColor: '#F2F3F2', borderBottomLeftRadius: 25, borderBottomRightRadius: 25, justifyContent: 'center', alignItems: 'center' },
  backButton: { position: 'absolute', top: 50, left: 20, zIndex: 1 },
  backIcon: { fontSize: 30, fontWeight: 'bold', color: '#181725' },
  productImage: { width: 250, height: 250 },
  infoSection: { padding: 20 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#181725' },
  heartIcon: { fontSize: 24, color: '#7C7C7C' },
  subtitle: { fontSize: 16, color: '#7C7C7C', marginTop: 5 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 30 },
  quantityControl: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { fontSize: 30, paddingHorizontal: 15, color: '#B3B3B3' },
  qtyBox: { borderWidth: 1, borderColor: '#E2E2E2', borderRadius: 15, paddingVertical: 10, paddingHorizontal: 18 },
  qtyText: { fontSize: 18, fontWeight: 'bold' },
  price: { fontSize: 24, fontWeight: 'bold', color: '#181725' },
  detailSection: { borderTopWidth: 1, borderColor: '#E2E2E2', paddingTop: 20 },
  accordionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10},
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#181725' },
  description: { fontSize: 13, color: '#7C7C7C', lineHeight: 21 },
  bottomBar: { padding: 20, backgroundColor: '#fff' },
  addToCartBtn: { backgroundColor: '#53B175', borderRadius: 19, paddingVertical: 18, alignItems: 'center' },
  addToCartText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});