import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Image
} from 'react-native';
import { Colors } from '../theme/colors';

const slides = [
  {
    id: 'jobs',
    title: 'Tìm kiếm hàng ngàn công việc mơ ước.',
    desc: 'Khám phá hàng ngàn cơ hội nghề nghiệp từ những công ty hàng đầu thế giới ngay hôm nay.',
    buttonLabel: 'Tiếp tục',
  },
  {
    id: 'cv',
    title: 'Xây dựng hồ sơ chuyên nghiệp',
    desc: 'Tạo CV ấn tượng chỉ trong vài phút với các mẫu thiết kế sẵn từ chuyên gia.',
    buttonLabel: 'Tiếp tục',
  },
  {
    id: 'chat',
    title: 'Kết nối nhanh chóng',
    desc: 'Trò chuyện trực tiếp với nhà tuyển dụng và nhận thông báo phỏng vấn ngay lập tức',
    buttonLabel: 'Bắt đầu',
  },
];

const ONBOARDING_IMAGES = {
  jobsHero: 'https://www.figma.com/api/mcp/asset/48a30fda-5a52-40c9-8ff3-508c460c7115',
  cvHero: 'https://www.figma.com/api/mcp/asset/481320ba-1cef-454f-97ea-84835ffca9ec',
  chatAvatar: 'https://www.figma.com/api/mcp/asset/5f45314a-fe7f-4955-ad4d-b26d44a101ef',
  slideIcon: 'https://www.figma.com/api/mcp/asset/d97d1c7f-517f-4da2-882c-225c8fd24647',
};

export const OnboardingScreen = ({ navigation }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = slides[currentSlide];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
      return;
    }

    navigation.navigate('RoleSelect');
  };

  const renderHero = () => {
    if (slide.id === 'jobs') {
      return (
        <View style={styles.heroWrap}>
          <View style={styles.heroCard}>
            <Image source={{ uri: ONBOARDING_IMAGES.jobsHero }} style={styles.heroImage} />
          </View>

          <View style={styles.floatingCompany}>
            <Text style={styles.floatingCompanyText}>⚙ Công ty uy tín</Text>
          </View>

          <View style={styles.floatingJobs}>
            <View style={styles.floatingJobsDot}>
              <Text style={styles.floatingJobsDotText}>▣</Text>
            </View>
            <View>
              <Text style={styles.floatingJobsLabel}>ĐÃ TÌM THẤY</Text>
              <Text style={styles.floatingJobsValue}>1,200+ Vị trí</Text>
            </View>
          </View>
        </View>
      );
    }

    if (slide.id === 'cv') {
      return (
        <View style={styles.heroWrap}>
          <View style={[styles.heroCard, styles.heroCardLarge]}>
            <Image source={{ uri: ONBOARDING_IMAGES.cvHero }} style={styles.heroImageWide} />
          </View>

          <View style={styles.floatingTemplate}>
            <View style={styles.templateIcon}>
              <Text style={styles.templateIconText}>✦</Text>
            </View>
            <View>
              <Text style={styles.templateLabel}>EXPERT TEMPLATE</Text>
              <Text style={styles.templateValue}>Modern Executive</Text>
            </View>
          </View>

          <View style={styles.floatingStrength}>
            <View style={styles.strengthRow}>
              <Text style={styles.strengthLabel}>CV Strength</Text>
              <Text style={styles.strengthValue}>85%</Text>
            </View>
            <View style={styles.strengthBar}>
              <View style={styles.strengthFill} />
            </View>
          </View>
        </View>
      );
    }

    return (
      <View style={styles.heroWrapChat}>
        <View style={styles.chatCardLeft}>
          <View style={styles.chatAvatar}>
            <Image source={{ uri: ONBOARDING_IMAGES.chatAvatar }} style={styles.chatAvatarImage} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.chatSender}>Hiring Manager</Text>
            <Text style={styles.chatBody}>
              Chào bạn! Chúng tôi đã xem qua portfolio của bạn và rất ấn tượng. Bạn có rảnh để trao đổi qua video call vào 2h chiều nay không?
            </Text>
          </View>
        </View>

        <View style={styles.chatCardRight}>
          <Text style={styles.chatBodyRight}>
            Dạ vâng, em sẵn sàng ạ! Em rất mong được tìm hiểu thêm về vị trí Senior Designer tại công ty.
          </Text>
        </View>

        <View style={styles.chatNotify}>
          <View style={styles.notifyIcon}>
            <Text style={styles.notifyIconText}>✓</Text>
          </View>
          <View>
            <Text style={styles.notifyLabel}>NOTIFICATION</Text>
            <Text style={styles.notifyText}>Phỏng vấn được xác nhận!</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {currentSlide > 0 ? (
          <Image source={{ uri: ONBOARDING_IMAGES.slideIcon }} style={styles.headerBrandIcon} />
        ) : (
          <View />
        )}
        <TouchableOpacity onPress={() => navigation.navigate('RoleSelect')}>
          <Text style={styles.skipTop}>Bỏ qua</Text>
        </TouchableOpacity>
      </View>

      {renderHero()}

      <View style={[styles.content, currentSlide === 2 && styles.contentCompact]}>
        <Text style={[styles.title, currentSlide === 0 && styles.titlePrimary, currentSlide !== 1 && styles.textCenter]}>
          {slide.title}
        </Text>
        <Text style={[styles.desc, currentSlide !== 1 && styles.textCenter]}>{slide.desc}</Text>

        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === currentSlide && styles.dotActive]}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.btn} onPress={handleNext}>
          <Text style={styles.btnText}>{slide.buttonLabel} →</Text>
        </TouchableOpacity>

        {currentSlide === 0 && (
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.skip}>
              Bạn đã có tài khoản? <Text style={styles.skipLink}>Đăng nhập</Text>
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export const RoleSelectScreen = ({ navigation }) => {
  const [selected, setSelected] = useState(null);

  const roles = [
    {
      id: 'candidate',
      icon: '👤',
      title: 'Tôi là Ứng viên',
      desc: 'Tìm kiếm cơ hội làm việc, xây dựng hồ sơ chuyên nghiệp và phát triển sự nghiệp của bạn.',
      cta: 'Khám phá ngay →',
      color: Colors.primary,
    },
    {
      id: 'recruiter',
      icon: '🏢',
      title: 'Tôi là Nhà tuyển dụng',
      desc: 'Đăng tin tuyển dụng, tìm kiếm ứng viên phù hợp và quản lý quy trình tuyển dụng hiệu quả.',
      cta: 'Bắt đầu tuyển dụng →',
      color: '#10B981',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.roleHeader}>
        <Text style={styles.roleTitle}>Career{'\n'}Architect</Text>
      </View>

      <View style={styles.roleContent}>
        <Text style={styles.roleSub}>Kiến tạo hành trình kiến tạo của bạn.</Text>
        <Text style={styles.roleDesc}>
          Để cá nhân hóa trải nghiệm, chúng tôi cần biết bạn là ai.
        </Text>

        {roles.map((role) => (
          <TouchableOpacity
            key={role.id}
            style={[styles.roleCard, selected === role.id && { borderColor: role.color, borderWidth: 2 }]}
            onPress={() => setSelected(role.id)}
          >
            <View style={[styles.roleIconWrap, { backgroundColor: `${role.color}15` }]}>
              <Text style={styles.roleIcon}>{role.icon}</Text>
            </View>
            <View style={styles.roleInfo}>
              <Text style={styles.roleCardTitle}>{role.title}</Text>
              <Text style={styles.roleCardDesc}>{role.desc}</Text>
              <Text style={[styles.roleCta, { color: role.color }]}>{role.cta}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.roleBtn, !selected && { opacity: 0.4 }]}
          disabled={!selected}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.roleBtnText}>Tiếp tục</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6F8' },
  header: {
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerBrandIcon: { width: 14, height: 20, resizeMode: 'contain', marginLeft: 2 },
  skipTop: { fontSize: 14, color: '#64748B', fontWeight: '500' },

  heroWrap: {
    height: 320,
    marginHorizontal: 32,
    marginTop: 8,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroWrapChat: {
    height: 330,
    marginHorizontal: 24,
    marginTop: 8,
    marginBottom: 8,
    justifyContent: 'center',
    gap: 14,
  },
  heroCard: {
    width: '100%',
    height: 280,
    borderRadius: 42,
    overflow: 'hidden',
    borderColor: '#FFFFFF',
    borderWidth: 3,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 7,
  },
  heroCardLarge: {
    height: 300,
    borderWidth: 0,
    backgroundColor: '#131F2F',
  },
  heroImage: { width: '100%', height: '100%' },
  heroImageWide: { width: '125%', height: '100%', marginLeft: '-12%' },

  floatingCompany: {
    position: 'absolute',
    right: -8,
    top: 34,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  floatingCompanyText: { color: '#003685', fontSize: 14, fontWeight: '700' },
  floatingJobs: {
    position: 'absolute',
    left: -8,
    bottom: -14,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
  },
  floatingJobsDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#56FBAB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingJobsDotText: { color: '#006D43', fontSize: 12, fontWeight: '700' },
  floatingJobsLabel: { fontSize: 10, color: '#737784', fontWeight: '700' },
  floatingJobsValue: { fontSize: 14, color: '#191B22', fontWeight: '800' },

  floatingTemplate: {
    position: 'absolute',
    top: 24,
    left: 24,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  templateIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#006D43',
    alignItems: 'center',
    justifyContent: 'center',
  },
  templateIconText: { color: '#FFFFFF', fontSize: 14 },
  templateLabel: { fontSize: 10, letterSpacing: 1, color: '#64748B' },
  templateValue: { fontSize: 14, color: '#003685', fontWeight: '700' },
  floatingStrength: {
    position: 'absolute',
    right: 24,
    bottom: 20,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 16,
    padding: 14,
    width: 190,
  },
  strengthRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  strengthLabel: { color: '#003685', fontSize: 12, fontWeight: '700' },
  strengthValue: { color: '#006D43', fontSize: 12, fontWeight: '700' },
  strengthBar: { height: 6, borderRadius: 3, backgroundColor: '#E2E2EB', overflow: 'hidden' },
  strengthFill: { width: '85%', height: '100%', backgroundColor: '#006D43' },

  chatCardLeft: {
    backgroundColor: 'rgba(255,255,255,0.86)',
    borderRadius: 24,
    padding: 14,
    flexDirection: 'row',
    gap: 10,
    alignSelf: 'flex-start',
    width: '86%',
  },
  chatAvatar: { width: 40, height: 40, borderRadius: 10, overflow: 'hidden', backgroundColor: '#E5E7EB' },
  chatAvatarImage: { width: '100%', height: '100%' },
  chatSender: { fontSize: 11, color: '#003685', fontWeight: '700', marginBottom: 4 },
  chatBody: { fontSize: 14, lineHeight: 22, color: '#434653' },
  chatCardRight: {
    backgroundColor: '#003685',
    borderRadius: 24,
    padding: 14,
    alignSelf: 'flex-end',
    width: '80%',
  },
  chatBodyRight: { color: '#FFFFFF', fontSize: 14, lineHeight: 22 },
  chatNotify: {
    position: 'absolute',
    right: 6,
    bottom: 2,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderColor: 'rgba(0,109,67,0.2)',
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notifyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#006D43',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifyIconText: { color: '#FFFFFF', fontWeight: '700' },
  notifyLabel: { color: '#006D43', fontSize: 12, letterSpacing: 1, fontWeight: '700' },
  notifyText: { color: '#191B22', fontSize: 14, fontWeight: '600' },

  content: { flex: 1, paddingHorizontal: 32, paddingTop: 8, paddingBottom: 28 },
  contentCompact: { paddingTop: 0 },
  textCenter: { textAlign: 'center' },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#191B22',
    marginBottom: 12,
    lineHeight: 38,
  },
  titlePrimary: { color: '#003685', lineHeight: 40 },
  desc: { fontSize: 16, color: '#434653', lineHeight: 26, marginBottom: 4 },
  dots: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
    marginBottom: 20,
    justifyContent: 'center',
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#CBD5E1' },
  dotActive: { width: 32, backgroundColor: '#003685' },
  btn: {
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: 'center',
    backgroundColor: '#003685',
    shadowColor: '#003685',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 5,
  },
  btnText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  skip: { textAlign: 'center', color: '#737784', fontSize: 14, marginTop: 20 },
  skipLink: { color: '#003685', fontWeight: '700' },

  roleHeader: { backgroundColor: Colors.primary, paddingTop: 60, paddingHorizontal: 28, paddingBottom: 32 },
  roleTitle: { fontSize: 32, fontWeight: '900', color: '#fff', lineHeight: 38 },
  roleContent: { flex: 1, paddingHorizontal: 24, paddingTop: 24 },
  roleSub: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 8 },
  roleDesc: { fontSize: 13, color: '#6B7280', marginBottom: 24, lineHeight: 20 },
  roleCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  roleIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  roleIcon: { fontSize: 26 },
  roleInfo: { flex: 1 },
  roleCardTitle: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 4 },
  roleCardDesc: { fontSize: 12, color: '#6B7280', lineHeight: 18, marginBottom: 6 },
  roleCta: { fontSize: 12, fontWeight: '700' },
  roleBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 8,
  },
  roleBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
