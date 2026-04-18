import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput
} from 'react-native';
import { Colors } from '../theme/colors';
import { Badge } from '../components/UIComponents';
import { companies } from '../data/mockData';

const StarRating = ({ rating }) => {
  return (
    <View style={styles.starRow}>
      {[1,2,3,4,5].map(i => (
        <Text key={i} style={[styles.star, i <= Math.round(rating) && styles.starActive]}>★</Text>
      ))}
      <Text style={styles.ratingNum}>{rating.toFixed(1)}</Text>
    </View>
  );
};

export const CompaniesScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['Danh sách', 'Đang theo dõi'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Công ty</Text>
        <TouchableOpacity><Text style={styles.searchIcon}>🔍</Text></TouchableOpacity>
      </View>

      {/* Hero banner */}
      <View style={styles.heroBanner}>
        <Text style={styles.heroBannerTitle}>Môi trường làm việc lý tưởng</Text>
        <Text style={styles.heroBannerSub}>Khám phá các công ty hàng đầu đang chờ bạn!</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredCompanies}>
          {companies.slice(0,3).map(c => (
            <TouchableOpacity key={c.id} style={styles.featuredChip} onPress={() => navigation.navigate('CompanyDetail', { company: c })}>
              <Text style={styles.featuredChipIcon}>{c.logo}</Text>
              <Text style={styles.featuredChipName}>{c.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {tabs.map((tab, i) => (
          <TouchableOpacity
            key={i} style={[styles.tab, activeTab === i && styles.tabActive]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {activeTab === 0 && companies.map(company => (
          <TouchableOpacity
            key={company.id}
            style={styles.companyCard}
            onPress={() => navigation.navigate('CompanyDetail', { company })}
          >
            <View style={[styles.companyLogo, { backgroundColor: company.color + '20' }]}>
              <Text style={styles.companyLogoText}>{company.logo}</Text>
            </View>
            <View style={styles.companyInfo}>
              <View style={styles.companyTopRow}>
                <Text style={styles.companyName}>{company.name}</Text>
                <Badge label={company.isFollowing ? 'Đang theo dõi' : 'Theo dõi'} variant={company.isFollowing ? 'success' : 'gray'} size="sm" />
              </View>
              <Text style={styles.companyMeta}>{company.industry} • {company.size} nhân viên</Text>
              <Text style={styles.companyLocation}>📍 {company.location}</Text>
              <View style={styles.companyBottom}>
                <StarRating rating={company.rating} />
                <Text style={styles.companyJobs}>{company.openJobs} việc đang tuyển</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {activeTab === 1 && (
          <View style={styles.followingList}>
            {companies.filter(c => c.isFollowing).length === 0 ? (
              <View style={styles.emptyFollow}>
                <Text style={styles.emptyFollowIcon}>🏢</Text>
                <Text style={styles.emptyFollowText}>Bạn chưa theo dõi công ty nào</Text>
              </View>
            ) : (
              companies.filter(c => c.isFollowing).map(company => (
                <TouchableOpacity key={company.id} style={styles.followCard}>
                  <Text style={styles.followLogo}>{company.logo}</Text>
                  <View style={styles.followInfo}>
                    <Text style={styles.followName}>{company.name}</Text>
                    <Text style={styles.followMeta}>{company.openJobs} việc mới</Text>
                  </View>
                  <TouchableOpacity style={styles.unfollowBtn}>
                    <Text style={styles.unfollowBtnText}>Hủy</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              ))
            )}
          </View>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

export const CompanyDetailScreen = ({ navigation, route }) => {
  const company = route?.params?.company || companies[0];
  const [following, setFollowing] = useState(company.isFollowing);
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['Tổng quan', 'Đánh giá', 'Việc làm', 'Văn hóa'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Công ty</Text>
        <TouchableOpacity><Text style={styles.shareIcon}>↗</Text></TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.detailHero}>
          <View style={[styles.detailLogoLarge, { backgroundColor: company.color + '20' }]}>
            <Text style={styles.detailLogoLargeText}>{company.logo}</Text>
          </View>
          <Text style={styles.detailCompanyName}>{company.name}</Text>
          <Text style={styles.detailCompanyMeta}>{company.location}</Text>
          <StarRating rating={company.rating} />
          <Text style={styles.detailReviewCount}>{company.reviewCount.toLocaleString()} đánh giá</Text>

          <View style={styles.detailActions}>
            <TouchableOpacity
              style={[styles.followBtn, following && styles.followingBtn]}
              onPress={() => setFollowing(!following)}
            >
              <Text style={[styles.followBtnText, following && styles.followingBtnText]}>
                {following ? '✓ Đang theo dõi' : '+ Theo dõi'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactBtn}>
              <Text style={styles.contactBtnText}>Liên hệ</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick stats */}
        <View style={styles.quickStats}>
          {[
            { label: 'Thành lập', value: '2008' },
            { label: 'Địa chỉ', value: 'Quận 1, TP. HCM' },
            { label: 'Quy mô', value: company.size },
          ].map((stat, i) => (
            <View key={i} style={styles.quickStat}>
              <Text style={styles.quickStatValue}>{stat.value}</Text>
              <Text style={styles.quickStatLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.detailTabs}>
          {tabs.map((tab, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.detailTab, activeTab === i && styles.detailTabActive]}
              onPress={() => setActiveTab(i)}
            >
              <Text style={[styles.detailTabText, activeTab === i && styles.detailTabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.tabContent}>
          {activeTab === 0 && (
            <View>
              <Text style={styles.overviewTitle}>Văn hóa & Môi trường</Text>
              <Text style={styles.overviewText}>
                Tại đây, chúng tôi không chỉ xây dựng phần mềm, chúng tôi xây dựng tương lai. Văn hóa làm việc đề cao sáng tạo, mỗi thành viên luôn được trân trọng và mỗi ý tưởng đều được trân trọng.
              </Text>
              <Text style={styles.overviewTitle}>Việc làm mới</Text>
              {[
                { title: 'Senior UI/UX Designer', salary: '$5,500 - $2,589', type: 'Full-time' },
                { title: 'Backend Engineer (Go)', salary: 'Thỏa thuận', type: 'Full-time' },
                { title: 'Product Manager', salary: 'Thỏa thuận', type: 'Full-time' },
              ].map((job, i) => (
                <TouchableOpacity key={i} style={styles.jobMini}>
                  <View>
                    <Text style={styles.jobMiniTitle}>{job.title}</Text>
                    <Text style={styles.jobMiniSalary}>{job.salary}</Text>
                  </View>
                  <View style={styles.jobMiniRight}>
                    <Badge label={job.type} variant="primary" size="sm" />
                    <TouchableOpacity style={styles.applyMiniBtn}>
                      <Text style={styles.applyMiniBtnText}>Ứng tuyển</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {activeTab === 1 && (
            <View>
              <View style={styles.ratingOverall}>
                <Text style={styles.ratingBig}>{company.rating.toFixed(1)}</Text>
                <StarRating rating={company.rating} />
                <Text style={styles.ratingCount}>{company.reviewCount} đánh giá</Text>
              </View>
              {[
                { label: 'Môi trường làm việc', score: 4.0 },
                { label: 'Lương lậu & Phúc lợi', score: 4.0 },
                { label: 'Ban quản lý', score: 3.8 },
              ].map((item, i) => (
                <View key={i} style={styles.ratingItem}>
                  <Text style={styles.ratingItemLabel}>{item.label}</Text>
                  <View style={styles.ratingBar}>
                    <View style={[styles.ratingBarFill, { width: `${(item.score/5)*100}%` }]} />
                  </View>
                  <Text style={styles.ratingItemScore}>{item.score.toFixed(1)}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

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
  searchIcon: { fontSize: 20 },
  shareIcon: { fontSize: 20, color: Colors.primary },
  heroBanner: { backgroundColor: Colors.primaryDark, padding: 20, marginBottom: 2 },
  heroBannerTitle: { fontSize: 16, fontWeight: '800', color: Colors.white, marginBottom: 4 },
  heroBannerSub: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 14 },
  featuredCompanies: {},
  featuredChip: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 50,
    paddingHorizontal: 14, paddingVertical: 8, marginRight: 8,
  },
  featuredChipIcon: { fontSize: 16 },
  featuredChipName: { fontSize: 12, color: Colors.white, fontWeight: '600' },
  tabs: { flexDirection: 'row', backgroundColor: Colors.white, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: Colors.primary },
  tabText: { fontSize: 13, color: Colors.gray400 },
  tabTextActive: { color: Colors.primary, fontWeight: '700' },
  list: { padding: 16 },
  companyCard: {
    flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 16, padding: 16,
    marginBottom: 12, borderWidth: 0.5, borderColor: Colors.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  companyLogo: { width: 56, height: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  companyLogoText: { fontSize: 28 },
  companyInfo: { flex: 1 },
  companyTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  companyName: { fontSize: 14, fontWeight: '700', color: Colors.black, flex: 1, marginRight: 8 },
  companyMeta: { fontSize: 11, color: Colors.gray500, marginBottom: 2 },
  companyLocation: { fontSize: 11, color: Colors.gray400, marginBottom: 8 },
  companyBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  companyJobs: { fontSize: 11, color: Colors.primary, fontWeight: '600' },
  starRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  star: { fontSize: 14, color: Colors.gray300 },
  starActive: { color: '#F59E0B' },
  ratingNum: { fontSize: 12, fontWeight: '700', color: Colors.gray700, marginLeft: 4 },
  followingList: { padding: 4 },
  emptyFollow: { alignItems: 'center', paddingVertical: 60 },
  emptyFollowIcon: { fontSize: 48, marginBottom: 16 },
  emptyFollowText: { fontSize: 14, color: Colors.gray500 },
  followCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 0.5, borderColor: Colors.border },
  followLogo: { fontSize: 28, marginRight: 12 },
  followInfo: { flex: 1 },
  followName: { fontSize: 14, fontWeight: '700', color: Colors.black },
  followMeta: { fontSize: 12, color: Colors.primary },
  unfollowBtn: { borderWidth: 1, borderColor: Colors.border, borderRadius: 50, paddingHorizontal: 14, paddingVertical: 7 },
  unfollowBtnText: { fontSize: 12, color: Colors.gray600 },
  detailHero: { backgroundColor: Colors.white, alignItems: 'center', padding: 24, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  detailLogoLarge: { width: 80, height: 80, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  detailLogoLargeText: { fontSize: 40 },
  detailCompanyName: { fontSize: 20, fontWeight: '800', color: Colors.black, marginBottom: 4 },
  detailCompanyMeta: { fontSize: 13, color: Colors.gray500, marginBottom: 8 },
  detailReviewCount: { fontSize: 12, color: Colors.gray400, marginTop: 4, marginBottom: 16 },
  detailActions: { flexDirection: 'row', gap: 10, width: '100%', marginTop: 4 },
  followBtn: { flex: 1, borderWidth: 1.5, borderColor: Colors.primary, borderRadius: 50, paddingVertical: 11, alignItems: 'center' },
  followingBtn: { backgroundColor: Colors.successLight, borderColor: Colors.success },
  followBtnText: { color: Colors.primary, fontWeight: '700', fontSize: 13 },
  followingBtnText: { color: Colors.success },
  contactBtn: { flex: 1, backgroundColor: Colors.primary, borderRadius: 50, paddingVertical: 11, alignItems: 'center' },
  contactBtnText: { color: Colors.white, fontWeight: '700', fontSize: 13 },
  quickStats: { flexDirection: 'row', backgroundColor: Colors.white, marginTop: 1 },
  quickStat: { flex: 1, alignItems: 'center', paddingVertical: 14, borderRightWidth: 0.5, borderRightColor: Colors.border },
  quickStatValue: { fontSize: 13, fontWeight: '700', color: Colors.black, marginBottom: 2 },
  quickStatLabel: { fontSize: 10, color: Colors.gray400 },
  detailTabs: { backgroundColor: Colors.white, marginTop: 1 },
  detailTab: { paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 2, borderBottomColor: 'transparent', marginLeft: 4 },
  detailTabActive: { borderBottomColor: Colors.primary },
  detailTabText: { fontSize: 13, color: Colors.gray400 },
  detailTabTextActive: { color: Colors.primary, fontWeight: '700' },
  tabContent: { padding: 20 },
  overviewTitle: { fontSize: 15, fontWeight: '700', color: Colors.black, marginBottom: 8, marginTop: 12 },
  overviewText: { fontSize: 13, color: Colors.gray600, lineHeight: 21 },
  jobMini: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: Colors.white, borderRadius: 12, padding: 14, marginBottom: 8,
    borderWidth: 0.5, borderColor: Colors.border,
  },
  jobMiniTitle: { fontSize: 13, fontWeight: '700', color: Colors.black, marginBottom: 3 },
  jobMiniSalary: { fontSize: 12, color: Colors.primary, fontWeight: '600' },
  jobMiniRight: { gap: 6, alignItems: 'flex-end' },
  applyMiniBtn: { backgroundColor: Colors.primary, borderRadius: 50, paddingHorizontal: 12, paddingVertical: 6 },
  applyMiniBtnText: { color: Colors.white, fontSize: 11, fontWeight: '700' },
  ratingOverall: { alignItems: 'center', padding: 20 },
  ratingBig: { fontSize: 48, fontWeight: '900', color: Colors.black },
  ratingCount: { fontSize: 12, color: Colors.gray400, marginTop: 4 },
  ratingItem: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  ratingItemLabel: { width: 140, fontSize: 12, color: Colors.gray700 },
  ratingBar: { flex: 1, height: 6, backgroundColor: Colors.gray100, borderRadius: 3, overflow: 'hidden' },
  ratingBarFill: { height: 6, backgroundColor: Colors.accent, borderRadius: 3 },
  ratingItemScore: { fontSize: 12, fontWeight: '700', color: Colors.gray700, width: 24 },
});
