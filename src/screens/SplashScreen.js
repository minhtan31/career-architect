import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Colors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.topDecor} />
      <View style={styles.midDecor} />

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoIcon}>Λ</Text>
          </View>
        </View>

        <Text style={styles.headline}>KIẾN TẠO{'\n'}SỰ NGHIỆP</Text>
        <Text style={styles.tagline}>BẮT ĐẦU TƯƠNG LAI CỦA BẠN</Text>
        <Text style={styles.subtitle}>
          Khám phá hàng ngàn cơ hội nghề nghiệp và kết nối với những tên tuổi lớn trong ngành tại Việt Nam.
        </Text>
      </View>

      <View style={styles.bottom}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate('Onboarding1')}
        >
          <Text style={styles.primaryBtnText}>Tiếp tục →</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginLink}>Bạn đã có tài khoản? <Text style={styles.loginLinkBold}>Đăng nhập</Text></Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F2060' },
  topDecor: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  midDecor: {
    position: 'absolute',
    bottom: height * 0.3,
    left: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  content: { flex: 1, paddingHorizontal: 32, paddingTop: 100, justifyContent: 'center' },
  logoContainer: { marginBottom: 40 },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  logoIcon: { fontSize: 28, color: '#fff', fontWeight: '700' },
  headline: {
    fontSize: 38,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 2,
    marginBottom: 8,
    lineHeight: 46,
  },
  tagline: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 3,
    marginBottom: 24,
    fontWeight: '500',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
  },
  bottom: {
    paddingHorizontal: 32,
    paddingBottom: 48,
    gap: 16,
  },
  primaryBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  loginLink: { textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: 13 },
  loginLinkBold: { color: '#fff', fontWeight: '700' },
});

export default SplashScreen;
