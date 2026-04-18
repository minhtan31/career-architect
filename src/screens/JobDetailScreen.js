import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions, Image
} from 'react-native';
import { Colors, BorderRadius } from '../theme/colors';
import { Badge, Button, MatchBar } from '../components/UIComponents';

const { width } = Dimensions.get('window');

const JobDetailScreen = ({ navigation, route }) => {
  const job = route?.params?.job || {
    id: '1',
    title: 'Chuyên viên Thiết kế Sản phẩm Cấp cao',
    company: 'Lumina Creative Agency',
    location: 'TP.HCM',
    salary: '$4,500 - $6,000',
    type: 'Toàn thời gian (Hybrid)',
    logo: '🎨',
    matchScore: 92,
    tags: ['UX/UI Design', 'Figma', 'Design Systems'],
    isNew: true,
    isSaved: false,
    isRemote: false,
    level: 'Senior',
    postedDays: 2,
    applicants: '15-20 Nhà',
    deadline: '2 ngày trước hạn nộp',
  };

  const [saved, setSaved] = useState(job.isSaved);
  const [activeTab, setActiveTab] = useState(0);

  const isLogoImage = typeof job.logo === 'string' && /^https?:\/\//i.test(job.logo);
  const safeMatchScore = Number.isFinite(Number(job.matchScore)) ? Number(job.matchScore) : 85;
  const safeApplicants = `${job.applicants ?? 24}`.replace(/ứng viên/gi, '').trim();
  const safeSalary = job.salary
    || `${job.salaryMain ?? 'Thỏa thuận'} ${job.salarySub ?? ''}`.replace(/\s+/g, ' ').trim();
  const safeType = job.type || 'Toàn thời gian';
  const safeWorkMode = job.isRemote ? 'Remote' : (safeType.toLowerCase().includes('hybrid') ? 'Hybrid' : 'Onsite');
  const safeCompany = job.company || 'TechGlobal Solutions';
  const safeLocation = job.location || 'Hà Nội';
  const safeExperience = job.level ? `${job.level}` : 'Trên 5 năm';

  const tabs = ['Chi tiết', 'Mô tả', 'Yêu cầu', 'Quyền lợi', 'Công ty'];

  const requirements = [
    'Tối thiểu 5 năm kinh nghiệm UI/UX Design với Figma',
    'Thành thạo Design System, Auto-layout 5.0, Component',
    'Kinh nghiệm làm việc giữa Design và Engineering',
    'Kỹ năng nghiên cứu người dùng và phân tích dữ liệu',
  ];

  const benefits = [
    '💰 Lương cạnh tranh, thưởng theo KPIs',
    '🏥 Bảo hiểm sức khỏe cao cấp',
    '📚 Ngân sách học tập 2 triệu/tháng',
    '🏠 Làm việc hybrid 3 ngày/tuần tại nhà',
    '💻 Laptop MacBook Pro + 16 triệu phụ cấp',
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết công việc</Text>
        <TouchableOpacity onPress={() => setSaved(!saved)}>
          <Text style={[styles.saveIcon, saved && styles.saveIconActive]}>
            {saved ? '🔖' : '🏷️'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Job Hero */}
        <View style={styles.heroCard}>
          <View style={styles.logoWrap}>
            {isLogoImage ? (
              <Image source={{ uri: job.logo }} style={styles.logoImage} />
            ) : (
              <Text style={styles.logo}>{job.logo}</Text>
            )}
          </View>
          <Text style={styles.jobTitle}>{job.title}</Text>
          <Text style={styles.company}>{safeCompany}</Text>
          <Text style={styles.location}>📍 {safeLocation}</Text>

          <View style={styles.tagsRow}>
            <Badge label={safeType} variant="primary" />
            {job.isNew && <Badge label="Mới" variant="success" />}
            <Badge label={`${safeApplicants} ứng viên`} variant="gray" />
          </View>

          <View style={styles.salaryRow}>
            <View style={styles.salaryCard}>
              <Text style={styles.salaryLabel}>Mức lương</Text>
              <Text style={styles.salaryValue}>{safeSalary}</Text>
            </View>
            <View style={styles.salaryCard}>
              <Text style={styles.salaryLabel}>Kinh nghiệm</Text>
              <Text style={styles.salaryValue}>{safeExperience}</Text>
            </View>
            <View style={styles.salaryCard}>
              <Text style={styles.salaryLabel}>Hình thức</Text>
              <Text style={styles.salaryValue}>{safeWorkMode}</Text>
            </View>
          </View>

          <View style={styles.matchRow}>
            <Text style={styles.matchLabel}>Mức độ phù hợp</Text>
            <Text style={styles.matchValue}>{safeMatchScore}%</Text>
          </View>
          <View style={styles.matchBarBg}>
            <View style={[styles.matchBarFill, { width: `${safeMatchScore}%` }]} />
          </View>
          <Text style={styles.matchDesc}>
            Kỹ năng và kinh nghiệm của bạn phù hợp với {safeMatchScore}% yêu cầu của vị trí này.
          </Text>
        </View>

        {/* Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll}>
          <View style={styles.tabsRow}>
            {tabs.map((tab, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.tab, activeTab === i && styles.tabActive]}
                onPress={() => setActiveTab(i)}
              >
                <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Tab Content */}
        <View style={styles.tabContent}>
          {activeTab === 0 && (
            <View>
              <Text style={styles.sectionTitle}>Mô tả công việc</Text>
              <Text style={styles.bodyText}>
                Với tư cách là Chuyên viên Thiết kế Sản phẩm Cấp cao tại Lumina, bạn sẽ chịu trách nhiệm định hình chiến lược thiết kế và đảm bảo chất lượng sản phẩm trải nghiệm người dùng tốt nhất. Bạn sẽ cộng tác chặt chẽ với các quan lý để xây dựng và phát triển hệ thống thiết kế.
              </Text>

              <Text style={styles.sectionTitle}>Yêu cầu chính</Text>
              {requirements.map((req, i) => (
                <View key={i} style={styles.reqItem}>
                  <Text style={styles.reqDot}>•</Text>
                  <Text style={styles.reqText}>{req}</Text>
                </View>
              ))}
            </View>
          )}

          {activeTab === 1 && (
            <View>
              <Text style={styles.sectionTitle}>Nhiệm vụ chính</Text>
              <Text style={styles.bodyText}>
                Kiến trúc hóa hệ thống: Thiết kế và phát triển component library với Figma, chuyển đổi từ các component rời rạc thành hệ thống thiết kế có trạng thái (states) và khả năng tương tác (accessibility).
              </Text>
              <Text style={styles.sectionTitle}>Mục tiêu công việc</Text>
              <Text style={styles.bodyText}>
                Định hình kiến trúc sản phẩm Design System, dẫn đầu trong quá trình tổ chức quy trình làm việc và giúp đội ngũ thiết kế nâng cao hiệu suất.
              </Text>
            </View>
          )}

          {activeTab === 2 && (
            <View>
              <Text style={styles.sectionTitle}>Năng lực chuyên môn</Text>
              {['Hệ thống thiết kế', 'Nghiên cứu người dùng', 'Kinh nghiệm và tư duy', 'Theo dõi tăng trưởng'].map((skill, i) => (
                <View key={i} style={styles.skillItem}>
                  <View style={styles.skillDot} />
                  <Text style={styles.skillText}>{skill}</Text>
                  <Badge label="Quan trọng" variant="warning" size="sm" />
                </View>
              ))}
            </View>
          )}

          {activeTab === 3 && (
            <View>
              <Text style={styles.sectionTitle}>Thu nhập & Thưởng</Text>
              {benefits.map((b, i) => (
                <Text key={i} style={styles.benefitItem}>{b}</Text>
              ))}
              <View style={styles.benefitBanner}>
                <Text style={styles.benefitBannerTitle}>🚀 Lộ trình phát triển bản thân</Text>
                <Text style={styles.benefitBannerText}>Được mentor 1-1 từ leaders với nhiều năm kinh nghiệm trong ngành.</Text>
              </View>
            </View>
          )}

          {activeTab === 4 && (
            <View>
              <Text style={styles.sectionTitle}>Về {safeCompany}</Text>
              <Text style={styles.bodyText}>
                TechGlobal Solutions là đơn vị tiên phong trong việc cung cấp các giải pháp công nghệ đám mây và chuyển đổi số cho các doanh nghiệp da quốc gia. Được thành lập năm 2010, chúng tôi tự hào về kinh nghiệm kiến tạo những sản phẩm công nghệ hàng đầu.
              </Text>
              <View style={styles.companyStats}>
                <View style={styles.companyStatItem}>
                  <Text style={styles.companyStatNumber}>120+</Text>
                  <Text style={styles.companyStatLabel}>Thành viên</Text>
                </View>
                <View style={styles.companyStatItem}>
                  <Text style={styles.companyStatNumber}>12</Text>
                  <Text style={styles.companyStatLabel}>Dự án lớn</Text>
                </View>
              </View>
            </View>
          )}
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.applyBtn} onPress={() => navigation.navigate('Apply', { job })}>
          <Text style={styles.applyBtnText}>Ứng tuyển ngay →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 54,
    paddingBottom: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  backBtn: { padding: 4 },
  backIcon: { fontSize: 22, color: Colors.black },
  headerTitle: { fontSize: 15, fontWeight: '700', color: Colors.black },
  saveIcon: { fontSize: 22, opacity: 0.3 },
  saveIconActive: { opacity: 1 },
  heroCard: {
    backgroundColor: Colors.white,
    margin: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  logoWrap: {
    width: 56, height: 56,
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 14,
    overflow: 'hidden',
  },
  logoImage: { width: '100%', height: '100%' },
  logo: { fontSize: 28 },
  jobTitle: { fontSize: 18, fontWeight: '800', color: Colors.black, marginBottom: 4 },
  company: { fontSize: 13, fontWeight: '600', color: Colors.gray600, marginBottom: 4 },
  location: { fontSize: 12, color: Colors.gray400, marginBottom: 12 },
  tagsRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: 16 },
  salaryRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  salaryCard: {
    flex: 1, backgroundColor: Colors.gray50,
    borderRadius: 10, padding: 10, alignItems: 'center',
  },
  salaryLabel: { fontSize: 10, color: Colors.gray400, marginBottom: 3 },
  salaryValue: { fontSize: 11, fontWeight: '700', color: Colors.black, textAlign: 'center' },
  matchRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  matchLabel: { fontSize: 13, fontWeight: '600', color: Colors.gray700 },
  matchValue: { fontSize: 13, fontWeight: '800', color: Colors.secondary },
  matchBarBg: { height: 8, backgroundColor: Colors.gray100, borderRadius: 4, overflow: 'hidden', marginBottom: 8 },
  matchBarFill: { height: 8, backgroundColor: Colors.secondary, borderRadius: 4 },
  matchDesc: { fontSize: 12, color: Colors.gray500, lineHeight: 18 },
  tabsScroll: { backgroundColor: Colors.white, marginBottom: 2 },
  tabsRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 4 },
  tab: {
    paddingHorizontal: 14, paddingVertical: 10,
    borderBottomWidth: 2, borderBottomColor: 'transparent', marginRight: 4,
  },
  tabActive: { borderBottomColor: Colors.primary },
  tabText: { fontSize: 13, color: Colors.gray400, fontWeight: '500' },
  tabTextActive: { color: Colors.primary, fontWeight: '700' },
  tabContent: { paddingHorizontal: 20, paddingTop: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: Colors.black, marginBottom: 10, marginTop: 16 },
  bodyText: { fontSize: 13, color: Colors.gray600, lineHeight: 21 },
  reqItem: { flexDirection: 'row', marginBottom: 8, alignItems: 'flex-start' },
  reqDot: { color: Colors.primary, marginRight: 8, marginTop: 2, fontSize: 16 },
  reqText: { flex: 1, fontSize: 13, color: Colors.gray600, lineHeight: 20 },
  skillItem: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  skillDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary },
  skillText: { flex: 1, fontSize: 13, color: Colors.gray700, fontWeight: '500' },
  benefitItem: { fontSize: 13, color: Colors.gray700, lineHeight: 28 },
  benefitBanner: {
    backgroundColor: Colors.primaryDark,
    borderRadius: 14, padding: 16, marginTop: 16,
  },
  benefitBannerTitle: { fontSize: 14, fontWeight: '700', color: Colors.white, marginBottom: 6 },
  benefitBannerText: { fontSize: 12, color: 'rgba(255,255,255,0.8)', lineHeight: 18 },
  companyStats: { flexDirection: 'row', gap: 12, marginTop: 16 },
  companyStatItem: {
    flex: 1, backgroundColor: Colors.primaryLight,
    borderRadius: 12, padding: 14, alignItems: 'center',
  },
  companyStatNumber: { fontSize: 22, fontWeight: '800', color: Colors.primary },
  companyStatLabel: { fontSize: 11, color: Colors.gray500, marginTop: 2 },
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: Colors.white,
    paddingHorizontal: 20, paddingVertical: 16,
    paddingBottom: 32,
    borderTopWidth: 0.5, borderTopColor: Colors.border,
  },
  applyBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 15, borderRadius: 50,
    alignItems: 'center',
  },
  applyBtnText: { color: Colors.white, fontWeight: '700', fontSize: 15 },
});

export default JobDetailScreen;
