import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  ScrollView, KeyboardAvoidingView, Platform
} from 'react-native';
import { Colors, BorderRadius } from '../theme/colors';

const InputField = ({ label, placeholder, secure, value, onChangeText, keyboardType }) => {
  const [show, setShow] = useState(false);
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secure && !show}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType || 'default'}
          autoCapitalize="none"
        />
        {secure && (
          <TouchableOpacity onPress={() => setShow(!show)} style={styles.eyeBtn}>
            <Text style={styles.eyeIcon}>{show ? '👁️' : '🙈'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.logoRow}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoText}>Λ</Text>
          </View>
          <Text style={styles.appName}>Career Architect</Text>
        </View>

        <Text style={styles.title}>Xin chào! 👋</Text>
        <Text style={styles.subtitle}>Thiết kế sự nghiệp vững chắc của bạn ngay hôm nay.</Text>

        <InputField label="Email" placeholder="example@career.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <InputField label="Mật khẩu" placeholder="••••••••••" secure value={password} onChangeText={setPassword} />

        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')} style={styles.forgotRow}>
          <Text style={styles.forgotText}>Quên mật khẩu?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.navigate('MainApp')}
        >
          <Text style={styles.loginBtnText}>Đăng nhập</Text>
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>hoặc tiếp tục với</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialIcon}>G</Text>
            <Text style={styles.socialText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialIcon}></Text>
            <Text style={styles.socialText}>Apple ID</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.registerRow}>
          <Text style={styles.registerText}>Chưa có tài khoản? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.registerLink}>Đăng ký ngay</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <View style={styles.logoRow}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoText}>Λ</Text>
          </View>
          <Text style={styles.appName}>Career Architect</Text>
        </View>

        <Text style={styles.title}>Tạo tài khoản</Text>
        <Text style={styles.subtitle}>Thiết kế sự nghiệp vững chắc của bạn ngay hôm nay.</Text>

        <InputField label="Họ tên" placeholder="Nguyễn Văn A" value={name} onChangeText={setName} />
        <InputField label="Email" placeholder="example@career.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <InputField label="Số điện thoại" placeholder="0912345678" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <InputField label="Mật khẩu" placeholder="Ít nhất 8 ký tự" secure value={password} onChangeText={setPassword} />

        <TouchableOpacity style={styles.loginBtn} onPress={() => navigation.navigate('OTPScreen')}>
          <Text style={styles.loginBtnText}>Đăng ký ngay →</Text>
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>hoặc</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialIcon}>G</Text>
            <Text style={styles.socialText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialIcon}></Text>
            <Text style={styles.socialText}>Apple ID</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.registerRow}>
          <Text style={styles.registerText}>Đã có tài khoản? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.registerLink}>Đăng nhập</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Text style={styles.backIcon}>←</Text>
      </TouchableOpacity>

      <View style={styles.fpIconWrap}>
        <Text style={styles.fpIcon}>🔒</Text>
      </View>

      <Text style={[styles.title, { marginTop: 16 }]}>Lấy lại{'\n'}mật khẩu</Text>
      <Text style={styles.subtitle}>
        Nhập email bạn đã đăng ký tài khoản Career Architect. Chúng tôi sẽ gửi mã OTP giúp bạn đặt lại mật khẩu.
      </Text>

      <InputField label="Email" placeholder="example@careerarchitect.com" value={email} onChangeText={setEmail} keyboardType="email-address" />

      <TouchableOpacity style={styles.loginBtn} onPress={() => navigation.navigate('OTPScreen')}>
        <Text style={styles.loginBtnText}>Gửi mã OTP →</Text>
      </TouchableOpacity>

      <View style={[styles.infoBox, { marginTop: 20 }]}>
        <Text style={styles.infoBoxText}>
          💡 Liên hệ bộ phận Chăm sóc Career Architect nếu bạn không nhận được email.
        </Text>
      </View>

      <TouchableOpacity style={styles.backToLogin} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.backToLoginText}>← Quay lại đăng nhập</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export const OTPScreen = ({ navigation }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Text style={styles.backIcon}>←</Text>
      </TouchableOpacity>

      <View style={styles.logoRow}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoText}>Λ</Text>
        </View>
        <Text style={styles.appName}>Career Architect</Text>
      </View>

      <Text style={styles.title}>Xác thực danh tính</Text>
      <Text style={styles.subtitle}>
        Chúng tôi đã gửi mã xác thực 6 số đến email của bạn. Vui lòng kiểm tra hộp thư.
      </Text>

      <View style={styles.otpRow}>
        {[0,1,2,3,4,5].map(i => (
          <View key={i} style={[styles.otpBox, i === 2 && styles.otpBoxActive]}>
            <Text style={styles.otpValue}>{[4,8,'','','',''][i]}</Text>
          </View>
        ))}
      </View>

      <View style={styles.timerRow}>
        <Text style={styles.timerText}>Gửi lại sau: </Text>
        <Text style={styles.timerCount}>02:43</Text>
      </View>

      <TouchableOpacity style={styles.loginBtn} onPress={() => navigation.navigate('NewPassword')}>
        <Text style={styles.loginBtnText}>Xác nhận ✓</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export const NewPasswordScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Text style={styles.backIcon}>←</Text>
      </TouchableOpacity>

      <Text style={[styles.title, { marginTop: 40 }]}>Thiết lập{'\n'}mật khẩu mới</Text>
      <Text style={styles.subtitle}>
        Đặt mật khẩu cho tài khoản Career Architect của bạn. Vui lòng kiểm tra rằng bạn tạo một mật khẩu mạnh.
      </Text>

      <InputField label="Mật khẩu mới" placeholder="Nhập mật khẩu mới..." secure />
      <InputField label="Xác nhận mật khẩu" placeholder="Nhập lại mật khẩu..." secure />

      <View style={styles.strengthRow}>
        <Text style={styles.strengthLabel}>Độ mạnh mật khẩu</Text>
        <View style={styles.strengthBars}>
          {[1,2,3,4].map(i => (
            <View key={i} style={[styles.strengthBar, i <= 2 && { backgroundColor: Colors.secondary }]} />
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.loginBtn} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.loginBtnText}>Cập nhật mật khẩu</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scroll: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 40 },
  backBtn: { marginBottom: 20, alignSelf: 'flex-start' },
  backIcon: { fontSize: 24, color: '#111' },
  logoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 28 },
  logoBadge: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center', marginRight: 8,
  },
  logoText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  appName: { fontSize: 16, fontWeight: '700', color: '#111' },
  title: { fontSize: 26, fontWeight: '800', color: '#111', marginBottom: 8, lineHeight: 33 },
  subtitle: { fontSize: 13, color: '#6B7280', lineHeight: 20, marginBottom: 28 },
  inputGroup: { marginBottom: 16 },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6 },
  inputWrapper: { position: 'relative' },
  input: {
    borderWidth: 1.5, borderColor: '#E5E7EB',
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13,
    fontSize: 14, color: '#111',
  },
  eyeBtn: { position: 'absolute', right: 12, top: 12 },
  eyeIcon: { fontSize: 18 },
  forgotRow: { alignItems: 'flex-end', marginTop: -4, marginBottom: 20 },
  forgotText: { color: Colors.primary, fontSize: 13, fontWeight: '600' },
  loginBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 15, borderRadius: 50,
    alignItems: 'center', marginBottom: 20,
  },
  loginBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  divider: { flex: 1, height: 1, backgroundColor: '#E5E7EB' },
  dividerText: { marginHorizontal: 12, color: '#9CA3AF', fontSize: 12 },
  socialRow: { flexDirection: 'row', gap: 12, marginBottom: 28 },
  socialBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: '#E5E7EB', borderRadius: 50,
    paddingVertical: 12, gap: 8,
  },
  socialIcon: { fontSize: 16, fontWeight: '700', color: '#374151' },
  socialText: { fontSize: 13, fontWeight: '600', color: '#374151' },
  registerRow: { flexDirection: 'row', justifyContent: 'center' },
  registerText: { color: '#6B7280', fontSize: 13 },
  registerLink: { color: Colors.primary, fontWeight: '700', fontSize: 13 },
  fpIconWrap: { width: 80, height: 80, backgroundColor: Colors.primaryLight, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  fpIcon: { fontSize: 36 },
  infoBox: { backgroundColor: '#FEF3C7', borderRadius: 12, padding: 14 },
  infoBoxText: { fontSize: 13, color: '#92400E', lineHeight: 20 },
  backToLogin: { alignItems: 'center', marginTop: 20 },
  backToLoginText: { color: Colors.primary, fontWeight: '600', fontSize: 13 },
  otpRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  otpBox: {
    flex: 1, height: 52, borderWidth: 1.5, borderColor: '#E5E7EB',
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  otpBoxActive: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  otpValue: { fontSize: 22, fontWeight: '700', color: '#111' },
  timerRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 24 },
  timerText: { color: '#6B7280', fontSize: 13 },
  timerCount: { color: Colors.success, fontWeight: '700', fontSize: 13 },
  strengthRow: { marginBottom: 24 },
  strengthLabel: { fontSize: 12, color: '#6B7280', marginBottom: 8 },
  strengthBars: { flexDirection: 'row', gap: 6 },
  strengthBar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: '#E5E7EB' },
});
