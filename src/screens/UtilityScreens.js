import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  ActivityIndicator, Switch, Animated
} from 'react-native';
import { Colors } from '../theme/colors';

// ========== DARK MODE HOME ==========
export const DarkModeHomeScreen = ({ navigation }) => {
  const jobs = [
    { title: 'Principal Solutions Designer', company: 'Bank Industries • To xa', salary: '$150k', icon: '🎯' },
    { title: 'Cloud Infrastructure Lead', company: 'Cloudbase Solutions • New York', salary: '$160k', icon: '☁️' },
    { title: 'Technical Strategy Director', company: 'Innovate AI • San Francisco', salary: '$180k+', icon: '🧠' },
  ];

  return (
    <View style={dark.container}>
      <View style={dark.header}>
        <View>
          <Text style={dark.greeting}>Kiến tạo sự nghiệp của bạn.</Text>
          <Text style={dark.sub}>Tìm bước tiếp theo phù hợp với sở trường của bạn — 4,280 vị trí tốt đang tuyển dụng!</Text>
        </View>
        <TouchableOpacity style={dark.notifBtn}>
          <Text style={{ fontSize: 20 }}>🔔</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Progress card */}
        <View style={dark.progressCard}>
          <Text style={dark.progressTitle}>THEO ĐÀ TĂNG TRƯỞNG</Text>
          <Text style={dark.progressLabel}>Tiến trình Sự nghiệp</Text>
          <View style={dark.progressBarWrap}>
            <View style={[dark.progressBarFill, { width: '84%' }]} />
          </View>
          <Text style={dark.progressPct}>+1</Text>
          <TouchableOpacity style={dark.progressBtn}>
            <Text style={dark.progressBtnText}>Kiến trúc sư Cao cấp</Text>
            <Text style={dark.progressBtnSub}>CloudBase Solutions • San Francisco, CA</Text>
          </TouchableOpacity>
          <View style={dark.progressStats}>
            <View style={dark.progressStat}>
              <Text style={dark.progressStatNum}>84%</Text>
              <Text style={dark.progressStatLabel}>Phù hợp</Text>
            </View>
            <View style={dark.progressStat}>
              <Text style={dark.progressStatNum}>Đang theo dõi</Text>
            </View>
          </View>
        </View>

        {/* Opportunities */}
        <View style={dark.section}>
          <Text style={dark.sectionTitle}>Cơ hội Tuyển chọn</Text>
          {jobs.map((job, i) => (
            <TouchableOpacity key={i} style={dark.jobCard} onPress={() => navigation.navigate('JobDetail')}>
              <View style={dark.jobIconWrap}>
                <Text style={{ fontSize: 20 }}>{job.icon}</Text>
              </View>
              <View style={dark.jobInfo}>
                <Text style={dark.jobTitle}>{job.title}</Text>
                <Text style={dark.jobCompany}>{job.company}</Text>
              </View>
              <Text style={dark.jobSalary}>{job.salary}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Mentors */}
        <View style={dark.section}>
          <Text style={dark.sectionTitle}>Môi thêm gần đây</Text>
          {[
            { name: 'Trưởng nhóm ha tầng', tags: ['Sysadmin', 'Terraform'] },
            { name: 'Kiến trúc sư sản phẩm chính', tags: ['Partner', 'UXlx', 'React'] },
          ].map((item, i) => (
            <View key={i} style={dark.mentorCard}>
              <Text style={dark.mentorName}>{item.name}</Text>
              <View style={dark.mentorTags}>
                {item.tags.map((tag, j) => (
                  <View key={j} style={dark.mentorTag}>
                    <Text style={dark.mentorTagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

// ========== LOADING SCREEN ==========
export const LoadingScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => navigation.navigate('MainApp'), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={util.loadingContainer}>
      <View style={util.loadingLogo}>
        <Text style={util.loadingLogoText}>Λ</Text>
      </View>
      <Text style={util.loadingAppName}>Career Architect</Text>
      <Text style={util.loadingTagline}>Đang tải...</Text>
      <ActivityIndicator size="large" color={Colors.primary} style={{ marginTop: 32 }} />
    </View>
  );
};

// ========== ERROR SCREEN ==========
export const ErrorScreen = ({ navigation }) => {
  return (
    <View style={util.errorContainer}>
      <View style={util.errorIconWrap}>
        <Text style={util.errorIcon}>⚠️</Text>
      </View>
      <Text style={util.errorTitle}>Đã có lỗi xảy ra</Text>
      <Text style={util.errorDesc}>
        Kiến trúc hệ thống đang gặp sự cố tạm thời. Chúng tôi không thể tải dữ liệu ngay lúc này.
      </Text>
      <TouchableOpacity style={util.retryBtn} onPress={() => navigation.goBack()}>
        <Text style={util.retryBtnText}>🔄 Thử lại</Text>
      </TouchableOpacity>
      <TouchableOpacity style={util.backBtn} onPress={() => navigation.navigate('MainApp')}>
        <Text style={util.backBtnText}>Quay lại</Text>
      </TouchableOpacity>
      <View style={util.errorDetails}>
        <Text style={util.errorDetailsLabel}>Chi tiết kỹ thuật:</Text>
        <Text style={util.errorDetailsCode}>ERR_CONNECTION_FAILED</Text>
        <Text style={util.errorDetailsTime}>18:30:05 GMT+7</Text>
      </View>
    </View>
  );
};

// ========== OFFLINE SCREEN ==========
export const OfflineScreen = ({ navigation }) => {
  return (
    <View style={util.offlineContainer}>
      <View style={util.offlineIconWrap}>
        <Text style={util.offlineIcon}>📡</Text>
      </View>
      <Text style={util.offlineTitle}>Mất kết nối</Text>
      <Text style={util.offlineDesc}>Bạn đang ngoại tuyến. Vui lòng kiểm tra kết nối internet và thử lại.</Text>
      <TouchableOpacity style={util.retryBtn}>
        <Text style={util.retryBtnText}>🔄 Thử lại</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[util.retryBtn, { backgroundColor: Colors.gray100, marginTop: 8 }]}>
        <Text style={[util.retryBtnText, { color: Colors.gray700 }]}>⚙️ Cài đặt mạng</Text>
      </TouchableOpacity>

      <View style={util.offlineCard}>
        <Text style={util.offlineCardTitle}>Tiếp tục công việc của bạn?</Text>
        <Text style={util.offlineCardDesc}>Bạn có thể xem các CV và hồ sơ đã lưu để ứng tuyển sau khi kết nối lại.</Text>
        <View style={util.offlineActions}>
          <TouchableOpacity style={util.offlineActionBtn}>
            <Text style={util.offlineActionIcon}>📄</Text>
            <Text style={util.offlineActionText}>CV</Text>
          </TouchableOpacity>
          <TouchableOpacity style={util.offlineActionBtn}>
            <Text style={util.offlineActionIcon}>🔖</Text>
            <Text style={util.offlineActionText}>Đã lưu</Text>
          </TouchableOpacity>
          <TouchableOpacity style={util.offlineActionBtn}>
            <Text style={util.offlineActionIcon}>👤</Text>
            <Text style={util.offlineActionText}>Hồ sơ</Text>
          </TouchableOpacity>
        </View>
        <View style={util.offlineBanner}>
          <Text style={util.offlineBannerText}>⚠️ Mạng không ổn định</Text>
        </View>
      </View>
    </View>
  );
};

// ========== UPDATE APP SCREEN ==========
export const UpdateScreen = ({ navigation }) => {
  return (
    <View style={util.updateContainer}>
      <View style={util.updateLogoWrap}>
        <View style={util.updateLogo}>
          <Text style={util.updateLogoText}>Λ</Text>
        </View>
        <Text style={util.updateAppName}>Career Architect</Text>
        <Text style={util.updateVersion}>Phiên bản mới có sẵn</Text>
      </View>

      <Text style={util.updateTitle}>Sẵn sàng để bứt phá?</Text>
      <Text style={util.updateDesc}>
        Chúng tôi vừa hoàn thiện bản cập nhật giúp bạn tìm kiếm và ứng tuyển nhanh hơn, thông minh hơn bao giờ hết.
      </Text>

      {[
        { icon: '🤖', title: 'Phân tích Growth Tracker', desc: 'Cập nhật liên tục, bám sát thị trường' },
        { icon: '🧠', title: 'Smart Applied Manager', desc: 'Quản lý đơn ứng tuyển thông minh' },
        { icon: '⚡', title: 'Hiển năng tối ưu', desc: 'Tốc độ nhanh hơn 40%' },
      ].map((feat, i) => (
        <View key={i} style={util.updateFeature}>
          <Text style={util.updateFeatureIcon}>{feat.icon}</Text>
          <View>
            <Text style={util.updateFeatureTitle}>{feat.title}</Text>
            <Text style={util.updateFeatureDesc}>{feat.desc}</Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={util.updateBtn}>
        <Text style={util.updateBtnText}>Cập nhật ngay →</Text>
      </TouchableOpacity>
      <TouchableOpacity style={util.skipUpdateBtn} onPress={() => navigation.navigate('MainApp')}>
        <Text style={util.skipUpdateBtnText}>Để sau</Text>
      </TouchableOpacity>
    </View>
  );
};

// ========== FEEDBACK SCREEN ==========
export const FeedbackScreen = ({ navigation }) => {
  const [category, setCategory] = useState('Ứng dụng');
  const [rating, setRating] = useState(0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Góp ý cho chúng tôi</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.feedbackDesc}>
          Chúng tôi luôn lắng nghe ý kiến từ bạn để hoàn thiện trải nghiệm sự nghiệp tốt nhất.
        </Text>

        <Text style={styles.fieldLabel}>Phân loại</Text>
        <View style={styles.categoryRow}>
          {['Ứng dụng', 'Giao diện', 'Tính năng'].map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryChip, category === cat && styles.categoryChipActive]}
              onPress={() => setCategory(cat)}
            >
              <Text style={[styles.categoryChipText, category === cat && styles.categoryChipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.fieldLabel}>Xếp hạng</Text>
        <View style={styles.stars}>
          {[1,2,3,4,5].map(i => (
            <TouchableOpacity key={i} onPress={() => setRating(i)}>
              <Text style={[styles.starBtn, i <= rating && styles.starBtnActive]}>★</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.fieldLabel}>Nội dung phản hồi</Text>
        <View style={styles.textAreaWrap}>
          <Text style={styles.textAreaPlaceholder}>Chia sẻ trải nghiệm của bạn với chúng tôi...</Text>
        </View>

        <Text style={styles.fieldLabel}>Hình ảnh đính kèm (không bắt buộc)</Text>
        <View style={styles.attachRow}>
          <TouchableOpacity style={styles.attachBtn}>
            <Text style={styles.attachBtnIcon}>📷</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.attachBtn}>
            <Text style={styles.attachBtnIcon}>🖼️</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitBtn}>
          <Text style={styles.submitBtnText}>Gửi góp ý →</Text>
        </TouchableOpacity>

        <View style={styles.supportLinks}>
          <TouchableOpacity style={styles.supportLink}>
            <Text style={styles.supportLinkIcon}>🌐</Text>
            <Text style={styles.supportLinkText}>Website Chính Thức</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.supportLink}>
            <Text style={styles.supportLinkIcon}>👥</Text>
            <Text style={styles.supportLinkText}>Facebook Community</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.supportLink}>
            <Text style={styles.supportLinkIcon}>💼</Text>
            <Text style={styles.supportLinkText}>LinkedIn Professional</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

// Dark styles
const dark = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1117' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 20, paddingTop: 56, paddingBottom: 20 },
  greeting: { fontSize: 22, fontWeight: '800', color: '#fff', maxWidth: 260, lineHeight: 28 },
  sub: { fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 8, maxWidth: 240, lineHeight: 18 },
  notifBtn: { width: 40, height: 40, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  progressCard: { backgroundColor: '#161B22', borderRadius: 20, margin: 16, padding: 20 },
  progressTitle: { fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: 2, marginBottom: 8 },
  progressLabel: { fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 10 },
  progressBarWrap: { height: 5, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden', marginBottom: 6 },
  progressBarFill: { height: 5, backgroundColor: Colors.secondary, borderRadius: 3 },
  progressPct: { fontSize: 18, fontWeight: '900', color: '#fff', marginBottom: 16 },
  progressBtn: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 14, marginBottom: 16 },
  progressBtnText: { fontSize: 13, fontWeight: '700', color: '#fff', marginBottom: 3 },
  progressBtnSub: { fontSize: 11, color: 'rgba(255,255,255,0.5)' },
  progressStats: { flexDirection: 'row', gap: 16 },
  progressStat: {},
  progressStatNum: { fontSize: 18, fontWeight: '800', color: '#fff' },
  progressStatLabel: { fontSize: 10, color: 'rgba(255,255,255,0.4)' },
  section: { paddingHorizontal: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: 'rgba(255,255,255,0.7)', marginBottom: 12 },
  jobCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#161B22', borderRadius: 14, padding: 14, marginBottom: 8 },
  jobIconWrap: { width: 42, height: 42, backgroundColor: Colors.primary + '30', borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  jobInfo: { flex: 1 },
  jobTitle: { fontSize: 13, fontWeight: '700', color: '#fff', marginBottom: 2 },
  jobCompany: { fontSize: 11, color: 'rgba(255,255,255,0.4)' },
  jobSalary: { fontSize: 12, fontWeight: '700', color: Colors.secondary },
  mentorCard: { backgroundColor: '#161B22', borderRadius: 12, padding: 14, marginBottom: 8 },
  mentorName: { fontSize: 13, fontWeight: '600', color: '#fff', marginBottom: 8 },
  mentorTags: { flexDirection: 'row', gap: 6 },
  mentorTag: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 50, paddingHorizontal: 10, paddingVertical: 4 },
  mentorTagText: { fontSize: 11, color: 'rgba(255,255,255,0.6)' },
});

// Utility styles
const util = StyleSheet.create({
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.white },
  loadingLogo: { width: 80, height: 80, backgroundColor: Colors.primary, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  loadingLogoText: { fontSize: 36, color: Colors.white, fontWeight: '900' },
  loadingAppName: { fontSize: 22, fontWeight: '800', color: Colors.black, marginBottom: 4 },
  loadingTagline: { fontSize: 14, color: Colors.gray400 },
  errorContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, backgroundColor: Colors.white },
  errorIconWrap: { width: 100, height: 100, backgroundColor: Colors.dangerLight, borderRadius: 50, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  errorIcon: { fontSize: 48 },
  errorTitle: { fontSize: 22, fontWeight: '800', color: Colors.black, marginBottom: 12 },
  errorDesc: { fontSize: 13, color: Colors.gray600, textAlign: 'center', lineHeight: 20, marginBottom: 28 },
  retryBtn: { backgroundColor: Colors.primary, borderRadius: 50, paddingHorizontal: 32, paddingVertical: 14, marginBottom: 10, width: '100%', alignItems: 'center' },
  retryBtnText: { color: Colors.white, fontWeight: '700', fontSize: 14 },
  backBtn: { paddingVertical: 10 },
  backBtnText: { color: Colors.gray500, fontSize: 13 },
  errorDetails: { backgroundColor: Colors.gray50, borderRadius: 12, padding: 14, width: '100%', marginTop: 24 },
  errorDetailsLabel: { fontSize: 11, color: Colors.gray400, marginBottom: 4 },
  errorDetailsCode: { fontSize: 13, fontWeight: '700', color: Colors.danger },
  errorDetailsTime: { fontSize: 11, color: Colors.gray400, marginTop: 2 },
  offlineContainer: { flex: 1, backgroundColor: Colors.white, padding: 28, justifyContent: 'center' },
  offlineIconWrap: { width: 80, height: 80, backgroundColor: Colors.gray100, borderRadius: 40, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 20 },
  offlineIcon: { fontSize: 40 },
  offlineTitle: { fontSize: 22, fontWeight: '800', color: Colors.black, textAlign: 'center', marginBottom: 8 },
  offlineDesc: { fontSize: 13, color: Colors.gray500, textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  offlineCard: { backgroundColor: Colors.gray50, borderRadius: 16, padding: 20, marginTop: 20 },
  offlineCardTitle: { fontSize: 14, fontWeight: '700', color: Colors.black, marginBottom: 6 },
  offlineCardDesc: { fontSize: 12, color: Colors.gray500, lineHeight: 18, marginBottom: 16 },
  offlineActions: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  offlineActionBtn: { flex: 1, alignItems: 'center', backgroundColor: Colors.white, borderRadius: 10, padding: 12, borderWidth: 0.5, borderColor: Colors.border },
  offlineActionIcon: { fontSize: 22, marginBottom: 4 },
  offlineActionText: { fontSize: 11, color: Colors.gray600, fontWeight: '600' },
  offlineBanner: { backgroundColor: Colors.warningLight, borderRadius: 8, padding: 10 },
  offlineBannerText: { fontSize: 12, color: Colors.warning, fontWeight: '600' },
  updateContainer: { flex: 1, backgroundColor: Colors.white, padding: 28, justifyContent: 'center' },
  updateLogoWrap: { alignItems: 'center', marginBottom: 28 },
  updateLogo: { width: 72, height: 72, backgroundColor: Colors.primary, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  updateLogoText: { fontSize: 32, color: Colors.white, fontWeight: '900' },
  updateAppName: { fontSize: 18, fontWeight: '800', color: Colors.black },
  updateVersion: { fontSize: 12, color: Colors.secondary, fontWeight: '600', marginTop: 4 },
  updateTitle: { fontSize: 24, fontWeight: '900', color: Colors.black, marginBottom: 12 },
  updateDesc: { fontSize: 13, color: Colors.gray600, lineHeight: 20, marginBottom: 24 },
  updateFeature: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  updateFeatureIcon: { fontSize: 28 },
  updateFeatureTitle: { fontSize: 14, fontWeight: '700', color: Colors.black },
  updateFeatureDesc: { fontSize: 12, color: Colors.gray500 },
  updateBtn: { backgroundColor: Colors.primary, borderRadius: 50, paddingVertical: 15, alignItems: 'center', marginTop: 24, marginBottom: 10 },
  updateBtnText: { color: Colors.white, fontWeight: '700', fontSize: 15 },
  skipUpdateBtn: { alignItems: 'center', paddingVertical: 10 },
  skipUpdateBtnText: { color: Colors.gray400, fontSize: 13 },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 54, paddingBottom: 14,
    backgroundColor: Colors.white, borderBottomWidth: 0.5, borderBottomColor: Colors.border,
  },
  backIcon: { fontSize: 22, color: Colors.black },
  title: { fontSize: 17, fontWeight: '800', color: Colors.black },
  content: { padding: 24 },
  feedbackDesc: { fontSize: 13, color: Colors.gray600, lineHeight: 20, marginBottom: 24 },
  fieldLabel: { fontSize: 13, fontWeight: '700', color: Colors.gray700, marginBottom: 10, marginTop: 16 },
  categoryRow: { flexDirection: 'row', gap: 8 },
  categoryChip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 50, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.white },
  categoryChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  categoryChipText: { fontSize: 13, color: Colors.gray600 },
  categoryChipTextActive: { color: Colors.white, fontWeight: '700' },
  stars: { flexDirection: 'row', gap: 8 },
  starBtn: { fontSize: 32, color: Colors.gray300 },
  starBtnActive: { color: '#F59E0B' },
  textAreaWrap: { backgroundColor: Colors.white, borderRadius: 12, borderWidth: 1, borderColor: Colors.border, padding: 16, minHeight: 120 },
  textAreaPlaceholder: { fontSize: 13, color: Colors.gray400 },
  attachRow: { flexDirection: 'row', gap: 10 },
  attachBtn: { width: 60, height: 60, backgroundColor: Colors.gray50, borderRadius: 12, borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  attachBtnIcon: { fontSize: 24 },
  submitBtn: { backgroundColor: Colors.primary, borderRadius: 50, paddingVertical: 15, alignItems: 'center', marginTop: 28 },
  submitBtnText: { color: Colors.white, fontWeight: '700', fontSize: 15 },
  supportLinks: { marginTop: 24, gap: 10 },
  supportLink: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  supportLinkIcon: { fontSize: 20 },
  supportLinkText: { fontSize: 13, color: Colors.primary, fontWeight: '600' },
});
