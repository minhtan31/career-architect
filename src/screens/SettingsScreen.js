import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { Colors } from '../theme/colors';

const SettingItem = ({ icon, label, value, onPress, isSwitch, switchValue, onToggle, danger }) => (
  <TouchableOpacity style={styles.settingItem} onPress={onPress} disabled={isSwitch}>
    <View style={styles.settingLeft}>
      <Text style={styles.settingIcon}>{icon}</Text>
      <Text style={[styles.settingLabel, danger && { color: Colors.danger }]}>{label}</Text>
    </View>
    {isSwitch ? (
      <Switch value={switchValue} onValueChange={onToggle} trackColor={{ true: Colors.primary }} />
    ) : (
      <View style={styles.settingRight}>
        {value && <Text style={styles.settingValue}>{value}</Text>}
        <Text style={styles.settingArrow}>›</Text>
      </View>
    )}
  </TouchableOpacity>
);

const SettingsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState(true);
  const [privacy, setPrivacy] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <Text style={styles.avatarText}>TM</Text>
            <View style={styles.premiumBadge}>
              <Text style={styles.premiumText}>PREMIUM MEMBER</Text>
            </View>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Le Thuy</Text>
            <Text style={styles.profileRole}>Product Designer tại VNTech</Text>
          </View>
        </View>

        {/* Account */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TÀI KHOẢN & CÁ NHÂN</Text>
          <View style={styles.card}>
            <SettingItem icon="🔐" label="Tài khoản & Bảo mật" onPress={() => {}} />
            <SettingItem icon="🔑" label="Đổi mật khẩu" onPress={() => navigation.navigate('ChangePassword')} />
            <SettingItem icon="🌐" label="Ngôn ngữ" value="Tiếng Việt" onPress={() => navigation.navigate('Language')} />
          </View>
        </View>

        {/* App Experience */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TRẢI NGHIỆM ỨNG DỤNG</Text>
          <View style={styles.card}>
            <SettingItem icon="🔔" label="Thông báo" isSwitch switchValue={notifications} onToggle={setNotifications} />
          </View>
        </View>

        {/* Legal */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>HỖ TRỢ & PHÁP LÝ</Text>
          <View style={styles.card}>
            <SettingItem icon="📜" label="Chính sách & Điều khoản" onPress={() => navigation.navigate('Privacy')} />
            <SettingItem icon="❓" label="Trợ giúp & Hỗ trợ" onPress={() => navigation.navigate('Help')} />
          </View>
        </View>

        {/* Logout */}
        <View style={styles.section}>
          <View style={styles.card}>
            <SettingItem icon="🚪" label="Đăng xuất" danger onPress={() => navigation.navigate('Splash')} />
          </View>
        </View>

        <Text style={styles.version}>CAREERVERSION 2.4.0 (2026)</Text>
        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 54, paddingBottom: 14,
    backgroundColor: Colors.white, borderBottomWidth: 0.5, borderBottomColor: Colors.border,
  },
  backIcon: { fontSize: 22, color: Colors.black },
  title: { fontSize: 17, fontWeight: '800', color: Colors.black },
  profileCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.white, padding: 20, marginBottom: 16,
    borderBottomWidth: 0.5, borderBottomColor: Colors.border,
  },
  avatarWrap: { alignItems: 'center', marginRight: 16 },
  avatarText: { width: 52, height: 52, backgroundColor: Colors.primary, borderRadius: 26, textAlign: 'center', textAlignVertical: 'center', fontSize: 18, fontWeight: '800', color: Colors.white, lineHeight: 52 },
  premiumBadge: { backgroundColor: Colors.primary, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2, marginTop: 4 },
  premiumText: { fontSize: 8, fontWeight: '800', color: Colors.white, letterSpacing: 0.5 },
  profileInfo: {},
  profileName: { fontSize: 16, fontWeight: '700', color: Colors.black },
  profileRole: { fontSize: 12, color: Colors.gray500, marginTop: 2 },
  section: { paddingHorizontal: 20, marginBottom: 16 },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: Colors.gray400, letterSpacing: 1, marginBottom: 8 },
  card: { backgroundColor: Colors.white, borderRadius: 14, overflow: 'hidden', borderWidth: 0.5, borderColor: Colors.border },
  settingItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: Colors.border,
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingIcon: { fontSize: 18 },
  settingLabel: { fontSize: 14, color: Colors.gray800 },
  settingRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  settingValue: { fontSize: 13, color: Colors.gray400 },
  settingArrow: { fontSize: 18, color: Colors.gray300 },
  version: { textAlign: 'center', fontSize: 11, color: Colors.gray300, marginBottom: 16 },
});

export default SettingsScreen;
