import { Ionicons } from '@expo/vector-icons';
import { faker } from '@faker-js/faker';
import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CardFlip from 'react-native-flip-card';

const CARD_WIDTH = 280;
const CARD_HEIGHT = 420;

const FlipCardComponent = ({ isFrozen }: { isFrozen: boolean }) => {
  const [showCVV, setShowCVV] = useState(false);
  const toggleCVV = () => setShowCVV(!showCVV);

  const cardNumber = faker.finance.creditCardNumber('#### #### #### ####');
  const expiry = '01/28';
  const cvv = faker.finance.creditCardCVV();
  const cardNumberChunks = cardNumber.split(' ');

  return (
    <CardFlip
      style={styles.cardContainer}
      flip={isFrozen}
      flipHorizontal={true}
      flipVertical={false}
    >
      {/* Frozen Side */}
      <View style={styles.imageCard}>
        <Image
          source={require('../assets/frozen-card.png')}
          style={styles.fullImage}
        />
      </View>

      {/* Unfrozen Side */}
      <View style={styles.cardUnfrozen}>
        <View style={styles.topRow}>
          <Image
            source={require('../assets/Yolo.png')}
            style={styles.yoloLogo}
            resizeMode="contain"
          />
          <Image
            source={require('../assets/yesbank.png')}
            style={styles.bankLogo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.cardInfoRow}>
          <View style={styles.cardNumberGroup}>
            {cardNumberChunks.map((chunk, idx) => (
              <Text key={idx} style={styles.cardNumberText}>
                {chunk}
              </Text>
            ))}
          </View>

          <View style={styles.expiryCvvColumn}>
            <View style={styles.expiryContainer}>
              <Text style={styles.label}>expiry</Text>
              <Text style={styles.expiryText}>{expiry}</Text>
            </View>

            <View style={styles.cvvContainer}>
              <Text style={styles.label}>cvv</Text>
              <View style={styles.cvvRow}>
                <Text
                  style={[
                    styles.value,
                    {
                      color: showCVV ? '#fff' : '#888',
                      fontSize: 38,
                    },
                  ]}
                >
                  {showCVV ? cvv : '***'}
                </Text>
                <TouchableOpacity onPress={toggleCVV}>
                  <Ionicons
                    name={showCVV ? 'eye-outline' : 'eye-off-outline'}
                    color="red"
                    size={28}
                    style={{ marginLeft: 10 }}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.copyRow}>
          <Ionicons name="copy-outline" size={16} color="red" style={{ marginRight: 6 }} />
          <Text style={styles.copyDetails}>copy details</Text>
        </TouchableOpacity>

        <Image
          source={require('../assets/rupay.png')}
          style={styles.rupayLogo}
          resizeMode="contain"
        />
      </View>
    </CardFlip>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginLeft: 20,
    marginTop: 20,
  },
  imageCard: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullImage: {
    width: '110%',
    height: '110%',
    resizeMode: 'cover',
    transform: [{ scale: 1.1 }, { translateX: 10 }], // Shift right
  },
  cardUnfrozen: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    backgroundColor: '#000000',
    padding: 24,
    justifyContent: 'space-between',
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(200,200,200,0.6)',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  yoloLogo: {
    width: 70,
    height: 40,
  },
  bankLogo: {
    width: 80,
    height: 40,
  },
  cardInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 30,
  },
  cardNumberGroup: {
    gap: 6,
  },
  cardNumberText: {
    color: '#fff',
    fontSize: 26,
    letterSpacing: 2,
    fontWeight: '700',
  },
  expiryCvvColumn: {
    paddingLeft: 10,
  },
  expiryContainer: {
    marginBottom: 20,
  },
  expiryText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'Courier New',
  },
  cvvContainer: {},
  cvvRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    color: '#aaa',
    fontSize: 14,
    marginBottom: 4,
    fontFamily: 'Courier New',
  },
  value: {
    fontWeight: '500',
    fontFamily: 'Courier New',
  },
  copyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  copyDetails: {
    color: 'red',
    fontSize: 18,
    fontWeight: '500',
    fontFamily: 'Courier New',
  },
  rupayLogo: {
    width: 80,
    height: 40,
    alignSelf: 'flex-end',
  },
});

export default FlipCardComponent;
