import React from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Image
} from 'react-native';

const PROFILE_IMAGE = 'https://www.figma.com/api/mcp/asset/4ef1c61b-f123-4d21-8764-ff35d4992266';
const HOME_ASSETS = {
  logo1: 'https://www.figma.com/api/mcp/asset/b5ace996-022f-485e-b81a-98cb055f86da',
  logo2: 'https://www.figma.com/api/mcp/asset/bef687ad-800d-4451-b4c6-84437cc31496',
  logo3: 'https://www.figma.com/api/mcp/asset/7583b608-6b2d-4dda-83d8-81f407cb5327',
  logo4: 'https://www.figma.com/api/mcp/asset/f7a848c0-51b5-4fae-8574-81649e6ab8dc',
  searchTop: 'https://www.figma.com/api/mcp/asset/a32c4dd7-2ba0-41a1-af0f-db1aab315de0',
  bell: 'https://www.figma.com/api/mcp/asset/d37e04f1-8a43-4899-912b-9999bbcc9bd7',
  searchInput: 'https://www.figma.com/api/mcp/asset/a26eeb1f-06b0-4860-bbe0-7836d8f0cd56',
  bookmark: 'https://www.figma.com/api/mcp/asset/eb4039f5-4e6f-4a39-906c-218acc51e18c',
  sortArrow: 'https://www.figma.com/api/mcp/asset/69eca3bf-b043-4866-a2e5-1571e84c00be',
  loadMoreArrow: 'https://www.figma.com/api/mcp/asset/0ccf6db8-bc7f-406d-9b62-a17e18d5f682',
};

const homeStats = [
  { value: '1.2k+', label: 'VIỆC LÀM MỚI', valueColor: '#006D43', cardStyle: 'default', labelColor: '#737784' },
  { value: '85%', label: 'ĐỘ PHÙ HỢP', valueColor: '#003685', cardStyle: 'default', labelColor: '#737784' },
  { value: '12', label: 'ĐÃ ỨNG TUYỂN', valueColor: '#007146', cardStyle: 'green', labelColor: 'rgba(0,113,70,0.7)' },
  { value: '04', label: 'LỜI MỜI PV', valueColor: '#003685', cardStyle: 'blue', labelColor: 'rgba(0,54,133,0.7)' },
];

const jobs = [
  {
    id: '1',
    logo: HOME_ASSETS.logo1,
    title: 'Senior Product\nDesigner',
    company: 'Lumina Tech Solutions • TP.\nHồ Chí Minh',
    tags: [
      { label: 'Full-time', type: 'gray' },
      { label: 'Remote', type: 'green' },
      { label: 'Thiết kế', type: 'blue' },
    ],
    salaryMain: '$2,500 -\n$4,000',
    salarySub: '/tháng',
    featured: false,
  },
  {
    id: '2',
    logo: HOME_ASSETS.logo2,
    title: 'Lead Frontend\nEngineer (React)',
    company: 'Finovate Asia • Hà Nội\n(Hybrid)',
    tags: [
      { label: 'Toàn thời gian', type: 'gray' },
      { label: 'Engineering', type: 'blue' },
      { label: 'Hot Job', type: 'green' },
    ],
    salaryMain: '$3,000 -\n$5,500',
    salarySub: '/tháng',
    featured: false,
  },
  {
    id: '3',
    logo: HOME_ASSETS.logo3,
    title: 'Creative Art Director',
    company: 'Studio Bloom • Đà Nẵng',
    tags: [
      { label: 'Toàn thời gian', type: 'gray' },
      { label: 'Creative', type: 'blue' },
    ],
    salaryMain: '$1,800 - $3,200',
    salarySub: '',
    featured: true,
  },
  {
    id: '4',
    logo: HOME_ASSETS.logo4,
    title: 'Marketing Manager',
    company: 'Growth Lab • TP. Hồ Chí\nMinh',
    tags: [
      { label: 'Hợp đồng', type: 'gray' },
      { label: 'Marketing', type: 'blue' },
    ],
    salaryMain: 'Thỏa thuận',
    salarySub: '',
    featured: false,
  },
];

const tagStyles = {
  gray: { backgroundColor: '#EDEDF6', color: '#434653' },
  green: { backgroundColor: 'rgba(86,251,171,0.2)', color: '#007146' },
  blue: { backgroundColor: 'rgba(0,75,180,0.1)', color: '#003685' },
};

const JobCard = ({ job, navigation }) => {
  const cardBody = (
    <View style={[styles.jobCard, job.featured && styles.jobCardFeatured]}>
      {job.featured && (
        <View style={styles.featuredBadgeRow}>
          <Text style={styles.featuredDot}>●</Text>
          <Text style={styles.featuredText}>ĐỀ XUẤT CHO BẠN</Text>
        </View>
      )}

      <View style={styles.jobHead}>
        <View style={styles.jobHeadLeft}>
          <View style={styles.jobLogo}>
            <Image source={{ uri: job.logo }} style={styles.jobLogoImage} />
          </View>
          <View>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <Text style={styles.jobCompany}>{job.company}</Text>
          </View>
        </View>
        <Image source={{ uri: HOME_ASSETS.bookmark }} style={styles.bookmarkIcon} />
      </View>

      <View style={styles.tagRow}>
        {job.tags.map((tag) => (
          <View key={`${job.id}-${tag.label}`} style={[styles.tag, { backgroundColor: tagStyles[tag.type].backgroundColor }]}>
            <Text style={[styles.tagText, { color: tagStyles[tag.type].color }]}>{tag.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.jobFoot}>
        <View>
          <Text style={styles.jobSalary}>{job.salaryMain}</Text>
          {!!job.salarySub && <Text style={styles.salarySub}>{job.salarySub}</Text>}
        </View>
        <View style={styles.applyBtn}>
          <Text style={styles.applyBtnText}>Ứng tuyển</Text>
        </View>
      </View>
    </View>
  );

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('JobDetail', { job })}>
      {cardBody}
    </TouchableOpacity>
  );
};

const HomeScreen = ({ navigation }) => (
  <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
    <View style={styles.header}>
      <View style={styles.profileWrap}>
        <View style={styles.profileImageWrap}>
          <Image source={{ uri: PROFILE_IMAGE }} style={styles.profileImage} />
        </View>
        <Text style={styles.profileName}>LỆ THỦY</Text>
      </View>
      <View style={styles.headerIcons}>
        <Image source={{ uri: HOME_ASSETS.searchTop }} style={styles.headerIconImage} />
        <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
          <Image source={{ uri: HOME_ASSETS.bell }} style={styles.headerIconBellImage} />
        </TouchableOpacity>
      </View>
    </View>

    <View style={styles.main}>
      <Text style={styles.heroTitle}>Khám phá cơ hội mới</Text>
      <Text style={styles.heroSub}>Chào mừng quay trở lại, Anh Tuấn! Có 124 công việc mới phù hợp với bạn.</Text>

      <TouchableOpacity style={styles.searchBar} onPress={() => navigation.navigate('Search')}>
        <Image source={{ uri: HOME_ASSETS.searchInput }} style={styles.searchIconImage} />
        <Text style={styles.searchText}>Tìm kiếm vị trí, công ty hoặc kỹ năng...</Text>
        <View style={styles.searchBtn}>
          <Text style={styles.searchBtnText}>Tìm kiếm</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.statsGrid}>
        {homeStats.map((item) => (
          <View
            key={item.label}
            style={[
              styles.statCard,
              item.cardStyle === 'green' ? styles.statCardGreen : null,
              item.cardStyle === 'blue' ? styles.statCardBlue : null,
              item.cardStyle === 'default' ? styles.statCardDefault : null,
            ]}
          >
            <Text style={[styles.statValue, { color: item.valueColor }]}>{item.value}</Text>
            <Text style={[styles.statLabel, { color: item.labelColor }]}>{item.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Danh sách công việc{'\n'}mới</Text>
        <TouchableOpacity>
          <View style={styles.sortWrap}>
            <Text style={styles.sortText}>Sắp xếp: Mới{'\n'}nhất</Text>
            <Image source={{ uri: HOME_ASSETS.sortArrow }} style={styles.sortArrowImage} />
          </View>
        </TouchableOpacity>
      </View>

      {jobs.map((job) => <JobCard key={job.id} job={job} navigation={navigation} />)}

      <TouchableOpacity style={styles.loadMore} onPress={() => navigation.navigate('Jobs')}>
        <Text style={styles.loadMoreText}>Xem thêm công việc</Text>
        <Image source={{ uri: HOME_ASSETS.loadMoreArrow }} style={styles.loadMoreArrowImage} />
      </TouchableOpacity>

      <View style={styles.bottomSpace} />
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  profileWrap: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  profileImageWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderColor: '#DAE2FF',
    borderWidth: 2,
    padding: 2,
    overflow: 'hidden',
  },
  profileImage: { width: '100%', height: '100%' },
  profileName: { fontSize: 18, color: '#1E3A8A', fontWeight: '700', letterSpacing: -0.4 },
  headerIcons: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  headerIconImage: { width: 18, height: 18, tintColor: '#475569' },
  headerIconBellImage: { width: 16, height: 20, tintColor: '#475569' },

  main: { paddingHorizontal: 24, paddingTop: 24 },
  heroTitle: { fontSize: 30, fontWeight: '800', color: '#003685', lineHeight: 36, letterSpacing: -0.75 },
  heroSub: { fontSize: 14, color: '#434653', lineHeight: 20, marginTop: 8 },
  searchBar: {
    backgroundColor: '#F3F3FC',
    borderRadius: 24,
    marginTop: 16,
    paddingVertical: 18,
    paddingLeft: 48,
    paddingRight: 16,
    justifyContent: 'center',
    position: 'relative',
  },
  searchIconImage: {
    position: 'absolute',
    left: 16,
    top: 17,
    width: 18,
    height: 18,
    tintColor: '#64748B',
  },
  searchText: { fontSize: 16, color: '#737784', paddingRight: 74 },
  searchBtn: {
    position: 'absolute',
    right: 8,
    top: 8,
    bottom: 8,
    width: 70,
    borderRadius: 16,
    backgroundColor: '#003685',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },

  statsGrid: {
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  statCard: {
    width: '47.6%',
    borderRadius: 24,
    paddingHorizontal: 21,
    paddingVertical: 16,
  },
  statCardDefault: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(195,198,213,0.15)',
  },
  statCardGreen: {
    backgroundColor: 'rgba(86,251,171,0.3)',
    borderWidth: 1,
    borderColor: 'rgba(0,109,67,0.1)',
  },
  statCardBlue: {
    backgroundColor: 'rgba(0,75,180,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(0,54,133,0.1)',
  },
  statValue: { fontSize: 24, fontWeight: '700', lineHeight: 32 },
  statLabel: { fontSize: 12, fontWeight: '500', letterSpacing: 0.6, marginTop: 4 },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
    marginBottom: 16,
    alignItems: 'center',
  },
  sectionTitle: { fontSize: 30 / 1.5, color: '#191B22', fontWeight: '700', lineHeight: 28 },
  sortWrap: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sortText: { color: '#003685', fontSize: 14, lineHeight: 20, fontWeight: '600', textAlign: 'right' },
  sortArrowImage: { width: 7, height: 4.5, tintColor: '#003685', marginTop: 10 },

  jobCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(195,198,213,0.1)',
    paddingHorizontal: 25,
    paddingVertical: 24,
    marginBottom: 14,
  },
  jobCardFeatured: {
    backgroundColor: 'rgba(0,54,133,0.05)',
    borderColor: 'rgba(0,54,133,0.1)',
    borderWidth: 1,
  },
  featuredBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  featuredDot: { color: '#006D43', fontSize: 10 },
  featuredText: { color: '#006D43', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  jobHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  jobHeadLeft: { flexDirection: 'row', gap: 16, flex: 1 },
  jobLogo: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#E2E2EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  jobLogoImage: { width: '100%', height: '100%' },
  bookmarkIcon: { width: 14, height: 18, tintColor: '#64748B', marginTop: 4 },
  jobTitle: { color: '#003685', fontSize: 18, fontWeight: '700', lineHeight: 28 },
  jobCompany: { color: '#434653', fontSize: 14, lineHeight: 20, marginTop: 2 },
  tagRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginTop: 14 },
  tag: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 },
  tagText: { fontSize: 12, fontWeight: '600' },
  jobFoot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 14 },
  jobSalary: { fontSize: 18, fontWeight: '700', color: '#191B22', lineHeight: 28 },
  salarySub: { fontSize: 12, color: '#737784', marginTop: -2 },
  applyBtn: {
    backgroundColor: '#006D43',
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 9,
  },
  applyBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },

  loadMore: {
    marginTop: 10,
    alignSelf: 'center',
    backgroundColor: '#E7E7F1',
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  loadMoreText: { color: '#003685', fontWeight: '700', fontSize: 16 },
  loadMoreArrowImage: { width: 12, height: 7, tintColor: '#003685' },
  bottomSpace: { height: 26 },
});

export default HomeScreen;
