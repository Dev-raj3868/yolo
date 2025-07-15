import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import FlipCard from '../components/FlipCard';

export default function App() {
  const [frozen, setFrozen] = useState(true);
  const [activeScreen, setActiveScreen] = useState('card'); // 'home', 'ginie', 'card'

  const toggleFreeze = () => setFrozen(prev => !prev);

  const renderMainContent = () => {
    if (activeScreen === 'home') {
      return <Text style={styles.centerText}>Welcome Home</Text>;
    }
    if (activeScreen === 'ginie') {
      return <Text style={styles.centerText}>Welcome Ginie</Text>;
    }

    // Default card screen
    return (
      <>
        <Text style={styles.cardSubheading}>YOUR DIGITAL DEBIT CARD</Text>

        <View style={styles.cardRow}>
          <View style={styles.cardWrapper}>
            <FlipCard isFrozen={frozen} />
          </View>

          {/* Freeze/Unfreeze Button */}
          <View style={styles.freezeWrapper}>
            <Pressable
              style={[
                styles.freezeBtn,
                frozen ? styles.freezeStyle : styles.unfreezeStyle,
              ]}
              onPress={toggleFreeze}
            >
              <Ionicons name="snow" size={22} color={frozen ? '#fff' : 'red'} />
            </Pressable>
            <Text
              style={[
                styles.freezeText,
                frozen ? styles.freezeTextWhite : styles.freezeTextRed,
              ]}
            >
              {frozen ? 'freeze' : 'unfreeze'}
            </Text>
          </View>
        </View>
      </>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subText}>select payment mode</Text>
        <Text style={styles.desc}>
          choose your preferred payment method to make payment.
        </Text>
        <View style={styles.toggle}>
          <Pressable
            style={[styles.toggleButton, styles.activeBtn]}
            onPress={() => setActiveScreen('card')}
          >
            <Text style={styles.activeText}>pay</Text>
          </Pressable>
          <Pressable style={styles.toggleButton}>
            <Text style={styles.inactiveText}>card</Text>
          </Pressable>
        </View>
      </View>

      {/* Render Main Content */}
      {renderMainContent()}

      {/* Line Image above Footer */}
      <Image source={require('../assets/line.png')} style={styles.footerLine} />

      {/* Footer */}
      <View style={styles.footer}>
        {/* Home */}
        <Pressable onPress={() => setActiveScreen('home')} style={styles.footerItem}>
          <View style={styles.footerIconCircle}>
            <Ionicons name="home-outline" size={22} color="#aaa" />
          </View>
          <Text style={styles.footerLabel}>home</Text>
        </Pressable>

        {/* YOLO Pay (center) */}
        <View style={styles.footerCenterWrapper}>
          <View style={styles.yoloButton}>
            <Ionicons name="qr-code-outline" size={28} color="#fff" />
          </View>
          <Text style={styles.footerLabel}>yolo pay</Text>
        </View>

        {/* Ginie */}
        <Pressable onPress={() => setActiveScreen('ginie')} style={styles.footerItem}>
          <View style={styles.footerIconCircle}>
            <Ionicons name="settings-outline" size={22} color="#aaa" />
          </View>
          <Text style={styles.footerLabel}>ginie</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    marginBottom: 20,
  },
  subText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
    paddingLeft: 20,
  },
  desc: {
    color: '#aaa',
    fontSize: 18,
    marginBottom: 20,
    paddingLeft: 20,
  },
  toggle: {
    flexDirection: 'row',
    marginBottom: 20,
    paddingLeft: 20,
  },
  toggleButton: {
    borderWidth: 2,
    paddingVertical: 12,
    paddingHorizontal: 34,
    borderRadius: 28,
    marginRight: 12,
    minWidth: 120,
    alignItems: 'center',
    borderColor: 'red',
  },
  activeBtn: {
    backgroundColor: '#000',
    borderColor: '#fff',
  },
  activeText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 20,
  },
  inactiveText: {
    color: 'red',
    fontSize: 20,
  },
  cardSubheading: {
    color: '#aaa',
    fontSize: 20,
    marginBottom: 10,
    paddingLeft: 20,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  cardWrapper: {
    width: 300,
    height: 450,
  },
  freezeWrapper: {
    alignItems: 'center',
    marginLeft: 15,
  },
  freezeBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D0D0D',
    borderWidth: 1.5,
  },
  freezeStyle: {
    borderColor: '#333',
  },
  unfreezeStyle: {
    borderColor: 'red',
  },
  freezeText: {
    fontSize: 13,
    marginTop: 6,
    fontWeight: '500',
  },
  freezeTextWhite: {
    color: '#fff',
  },
  freezeTextRed: {
    color: 'red',
  },
  centerText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 100,
  },
  footerLine: {
    width: '120%',
    height: 60,
    resizeMode: 'contain',
    marginTop: 20,
    marginLeft: -45,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#0D0D0D',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#111',
  },
  footerItem: {
    alignItems: 'center',
  },
  footerIconCircle: {
    backgroundColor: '#1a1a1a',
    padding: 12,
    borderRadius: 30,
    marginBottom: 4,
  },
  footerCenterWrapper: {
    alignItems: 'center',
    marginTop: -25,
  },
  yoloButton: {
    backgroundColor: '#000',
    borderColor: '#fff',
    borderWidth: 2,
    borderRadius: 40,
    padding: 14,
  },
  footerLabel: {
    fontSize: 10,
    color: '#aaa',
    marginTop: 4,
  },
});
