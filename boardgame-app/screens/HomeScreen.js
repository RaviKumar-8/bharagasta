import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';

const COLORS = {
  primary: '#29204B',
  accent: '#E3AD48',
  text: '#F6EBD7',
  background: '#171522',
  secondary: '#493B70',
  muted: '#BDB4CC',
};

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <View style={styles.container}>
        {/* Decorative background */}
        <View pointerEvents="none" style={styles.topGlow} />
        <View pointerEvents="none" style={styles.bottomGlow} />

        {/* Top ornament */}
        <View style={styles.topOrnament}>
          <View style={styles.ornamentLine} />
          <Text style={styles.ornamentStar}>✦</Text>
          <View style={styles.ornamentLine} />
        </View>

        {/* Main content */}
        <View style={styles.content}>
          {/* Bharagasta branding */}
          <View style={styles.brandMark}>
            <Text style={styles.dice}>⚄</Text>

            <View style={styles.brandTitleWrap}>
              <Text style={styles.eyebrow}>
                THE ROYAL STRATEGY GAME
              </Text>

              <Text style={styles.titleText}>
                BHARAGASTA
              </Text>
              <Text style ={styles.titleText}>
                MOBILE KING
              </Text>
            </View>

            <Text style={styles.dice}>⚄</Text>
          </View>

          {/* Decorative divider */}
          <View style={styles.titleDivider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerDiamond}>◆</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Welcome text */}
          <Text style={styles.subtitleText}>
            A GAME OF STRATEGY,
          </Text>

          <Text style={styles.subtitleHighlight}>
            FORTUNE & GLORY
          </Text>

          <Text style={styles.description}>
            Welcome to the 7×7 strategy arena. Roll the dice,
            plan your moves, and claim your victory.
          </Text>

          {/* Navigation buttons */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate('login')}
              activeOpacity={0.82}
              accessibilityRole="button"
              accessibilityLabel="Login"
            >
              <Text style={styles.primaryButtonText}>
                LOGIN
              </Text>

              <Text style={styles.buttonArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate('register')}
              activeOpacity={0.82}
              accessibilityRole="button"
              accessibilityLabel="Register"
            >
              <Text style={styles.secondaryButtonText}>
                CREATE ACCOUNT
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerLine} />

          <Text style={styles.footerText}>
            THINK • PLAY • CONQUER
          </Text>

          <View style={styles.footerLine} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 26,
    paddingTop: 34,
    paddingBottom: 24,
    overflow: 'hidden',
  },

  topGlow: {
    position: 'absolute',
    width: 330,
    height: 330,
    borderRadius: 165,
    backgroundColor: COLORS.primary,
    opacity: 0.72,
    top: -205,
    alignSelf: 'center',
  },

  bottomGlow: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: COLORS.secondary,
    opacity: 0.22,
    bottom: -210,
    alignSelf: 'center',
  },

  topOrnament: {
    width: '72%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 10,
  },

  ornamentLine: {
    height: 1,
    flex: 1,
    backgroundColor: COLORS.secondary,
  },

  ornamentStar: {
    color: COLORS.accent,
    fontSize: 17,
  },

  content: {
    width: '100%',
    maxWidth: 430,
    alignItems: 'center',
    marginTop: -8,
  },

  brandMark: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  dice: {
    color: COLORS.accent,
    fontSize: 30,
    textShadowColor: 'rgba(227, 173, 72, 0.35)',
    textShadowRadius: 12,
  },

  brandTitleWrap: {
    alignItems: 'center',
  },

  eyebrow: {
    color: COLORS.accent,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 3,
    marginBottom: 8,
  },

  titleText: {
    color: COLORS.text,
    fontSize: 31,
    fontWeight: '900',
    letterSpacing: 2.2,
    textAlign: 'center',
  },

  titleDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '76%',
    gap: 12,
    marginTop: 22,
    marginBottom: 25,
  },

  dividerLine: {
    height: 1,
    flex: 1,
    backgroundColor: COLORS.secondary,
  },

  dividerDiamond: {
    color: COLORS.accent,
    fontSize: 10,
  },

  subtitleText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 3,
    textAlign: 'center',
  },

  subtitleHighlight: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 3,
    marginTop: 7,
    textAlign: 'center',
  },

  description: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 17,
    marginBottom: 34,
    paddingHorizontal: 8,
  },

  buttonGroup: {
    width: '100%',
    gap: 13,
  },

  primaryButton: {
    minHeight: 56,
    backgroundColor: COLORS.accent,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F2CB7B',
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: COLORS.accent,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 9,
  },

  primaryButtonText: {
    color: COLORS.background,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 2,
  },

  buttonArrow: {
    position: 'absolute',
    right: 20,
    color: COLORS.background,
    fontSize: 27,
    lineHeight: 29,
    fontWeight: '300',
  },

  secondaryButton: {
    minHeight: 54,
    backgroundColor: 'rgba(73, 59, 112, 0.24)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  secondaryButtonText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.6,
  },

  footer: {
    width: '82%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  footerLine: {
    height: 1,
    flex: 1,
    backgroundColor: COLORS.secondary,
    opacity: 0.8,
  },

  footerText: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
  },
});
