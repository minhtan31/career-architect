import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput
} from 'react-native';
import { Colors } from '../theme/colors';
import JobCard from '../components/JobCard';
import { jobs } from '../data/mockData';

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  const recentSearches = ['UI Designer', 'Product Manager', 'Frontend Developer'];
  const suggestions = ['Product Designer', 'Senior Product Designer', 'Product Design Manager'];
  const popular = ['UX Designer', 'Data Scientist', 'React Native', 'AI Engineer', 'Product Manager', 'Marketing'];

  const categories = [
    { label: 'Tài chính', icon: '💰', count: '650 vị trí', bg: '#10B981' },
    { label: 'Thiết kế', icon: '🎨', count: '320 vị trí', bg: '#10B981' },
    { label: 'Marketing', icon: '📣', count: '880 tin mới', bg: '#6B7280' },
    { label: 'Y tế', icon: '🏥', count: '190 vị trí', bg: '#6B7280' },
  ];

  const collections = [
    { title: 'Làm việc từ xa', sub: 'Khám phá vị trí...' },
    { title: 'Tập đoàn', sub: 'Cơ hội lớn...' },
  ];

  const handleSearch = () => {
    if (query.trim()) setShowResults(true);
  };

  const filteredJobs = jobs.filter(j =>
    j.title.toLowerCase().includes(query.toLowerCase()) ||
    j.company.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={st.container}>
      {/* Header */}
      <View style={st.header}>
        <View style={st.headerTop}>
          <View style={st.headerLogo}>
            <View style={st.logoDot} />
            <Text style={st.logoText}>Career Vision</Text>
          </View>
          <TouchableOpacity style={st.bellBtn}>
            <Text style={{ fontSize: 18 }}>🔔</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Autocomplete overlay */}
      {query.length > 0 && !showResults && (
        <View style={st.autocomplete}>
          {suggestions.filter(s => s.toLowerCase().includes(query.toLowerCase())).map((s, i) => (
            <TouchableOpacity key={i} style={st.autocompleteItem} onPress={() => { setQuery(s); setShowResults(true); }}>
              <Text style={st.autocompleteIcon}>🔍</Text>
              <Text style={st.autocompleteText}>{s}</Text>
            </TouchableOpacity>
          ))}
          {recentSearches.filter(s => s.toLowerCase().includes(query.toLowerCase())).map((s, i) => (
            <TouchableOpacity key={`r${i}`} style={st.autocompleteItem} onPress={() => { setQuery(s); setShowResults(true); }}>
              <Text style={st.autocompleteIcon}>🕐</Text>
              <Text style={st.autocompleteText}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <ScrollView showsVerticalScrollIndicator={false}>
        {!showResults ? (
          <View style={st.content}>
            {/* Title */}
            <Text style={st.mainTitle}>Tìm kiếm</Text>
            <Text style={st.mainTitleGreen}>cơ hội mới</Text>

            {/* Search bar */}
            <View style={st.searchRow}>
              <View style={st.searchInputWrap}>
                <Text style={st.searchIconText}>🔍</Text>
                <TextInput
                  style={st.searchInput}
                  placeholder="Vị trí, công ty hoặc kỹ năng..."
                  placeholderTextColor="#9CA3AF"
                  value={query}
                  onChangeText={(t) => { setQuery(t); if (!t) setShowResults(false); }}
                  onSubmitEditing={handleSearch}
                  returnKeyType="search"
                />
                {query.length > 0 && (
                  <TouchableOpacity onPress={() => { setQuery(''); setShowResults(false); }}>
                    <Text style={st.clearIcon}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>
              <TouchableOpacity style={st.searchBtn} onPress={handleSearch}>
                <Text style={st.searchBtnText}>Tìm</Text>
              </TouchableOpacity>
            </View>

            {/* Từ khóa phổ biến */}
            <View style={st.sectionHeader}>
              <Text style={st.sectionTitle}>Từ khóa phổ biến</Text>
              <Text style={{ fontSize: 14 }}>↗️</Text>
            </View>
            <View style={st.pillsRow}>
              {popular.map((p, i) => (
                <TouchableOpacity key={i} style={st.pill} onPress={() => { setQuery(p); setShowResults(true); }}>
                  <Text style={st.pillText}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Danh mục gợi ý */}
            <Text style={st.sectionTitle}>Danh mục gợi ý</Text>

            {/* Featured category card */}
            <TouchableOpacity style={st.featuredCat} onPress={() => { setQuery('Công nghệ'); setShowResults(true); }}>
              <View style={st.featuredCatIcon}>
                <Text style={{ fontSize: 28 }}>💻</Text>
              </View>
              <Text style={st.featuredCatTitle}>Công nghệ & Phần mềm</Text>
              <Text style={st.featuredCatCount}>1.2k+ tin tuyển dụng</Text>
            </TouchableOpacity>

            {/* Category grid 2x2 */}
            <View style={st.catGrid}>
              {categories.map((cat, i) => (
                <TouchableOpacity key={i} style={st.catCard} onPress={() => { setQuery(cat.label); setShowResults(true); }}>
                  <View style={[st.catCardIcon, { backgroundColor: cat.bg }]}>
                    <Text style={{ fontSize: 20 }}>{cat.icon}</Text>
                  </View>
                  <Text style={st.catCardLabel}>{cat.label}</Text>
                  <Text style={st.catCardCount}>{cat.count}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Bộ sưu tập nghề nghiệp */}
            <Text style={st.sectionTitle}>Bộ sưu tập nghề nghiệp</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={st.collectionsRow}>
              {collections.map((c, i) => (
                <View key={i} style={st.collectionCard}>
                  <View style={st.collectionOverlay}>
                    <Text style={st.collectionTitle}>{c.title}</Text>
                    <Text style={st.collectionSub}>{c.sub}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        ) : (
          <View style={st.results}>
            {/* Back to search */}
            <TouchableOpacity style={st.backToSearch} onPress={() => { setQuery(''); setShowResults(false); }}>
              <Text style={{ fontSize: 16 }}>←</Text>
              <Text style={st.backToSearchText}>Quay lại tìm kiếm</Text>
            </TouchableOpacity>

            {/* Filter bar */}
            <View style={st.filterBar}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <TouchableOpacity style={st.filterBtn} onPress={() => navigation.navigate('Filter')}>
                  <Text style={st.filterBtnIcon}>⚙️</Text>
                  <Text style={st.filterBtnText}>Bộ lọc</Text>
                </TouchableOpacity>
                {['TP Hồ Chí Minh', 'Trên $500'].map((f, i) => (
                  <View key={i} style={st.activeFilter}>
                    <Text style={st.activeFilterText}>{f}</Text>
                    <TouchableOpacity><Text style={st.removeFilter}>✕</Text></TouchableOpacity>
                  </View>
                ))}
              </ScrollView>
            </View>

            <Text style={st.resultCount}>{filteredJobs.length} công việc phù hợp</Text>

            {filteredJobs.length === 0 ? (
              <View style={st.noResult}>
                <Text style={st.noResultIcon}>🔍</Text>
                <Text style={st.noResultTitle}>Rất tiếc, không tìm thấy công việc phù hợp</Text>
                <Text style={st.noResultDesc}>Thử thay đổi bộ lọc hoặc từ khóa để tìm thấy nhiều cơ hội nghề nghiệp hơn bạn nhé.</Text>
                <TouchableOpacity style={st.clearFilterBtn} onPress={() => { setQuery(''); setShowResults(false); }}>
                  <Text style={st.clearFilterBtnText}>✕ Xóa bộ lọc</Text>
                </TouchableOpacity>
                <View style={st.suggestBox}>
                  <Text style={st.suggestTitle}>🎯 Cải thiện cơ hội</Text>
                  <Text style={st.suggestDesc}>Cập nhật kỹ năng trong hồ sơ để AI có thể tìm cơ hội phù hợp hơn.</Text>
                  <TouchableOpacity style={st.suggestBtn}>
                    <Text style={st.suggestBtnText}>Cập nhật Profile</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onPress={() => navigation.navigate('JobDetail', { job })}
                />
              ))
            )}
          </View>
        )}
        <View style={{ height: 80 }} />
      </ScrollView>


    </View>
  );
};

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F6FF' },
  header: {
    backgroundColor: '#fff', paddingTop: 54, paddingBottom: 12,
    paddingHorizontal: 20, borderBottomWidth: 0.5, borderBottomColor: '#E5E7EB',
  },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerLogo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#0B3A82' },
  logoText: { fontSize: 16, fontWeight: '800', color: '#111827' },
  bellBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },

  content: { padding: 20, paddingTop: 24 },
  mainTitle: { fontSize: 28, fontWeight: '900', color: '#111827', lineHeight: 34 },
  mainTitleGreen: { fontSize: 28, fontWeight: '900', color: '#10B981', lineHeight: 34, marginBottom: 20 },

  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 24 },
  searchInputWrap: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 50,
    paddingHorizontal: 14, paddingVertical: 12,
    borderWidth: 1, borderColor: '#E5E7EB',
  },
  searchIconText: { fontSize: 14, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 13, color: '#111827' },
  clearIcon: { fontSize: 14, color: '#9CA3AF' },
  searchBtn: { backgroundColor: '#0B3A82', paddingHorizontal: 18, paddingVertical: 13, borderRadius: 50 },
  searchBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 12 },

  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 28 },
  pill: { paddingHorizontal: 14, paddingVertical: 8, backgroundColor: '#fff', borderRadius: 50, borderWidth: 1, borderColor: '#E5E7EB' },
  pillText: { fontSize: 12, color: '#374151', fontWeight: '500' },

  featuredCat: { backgroundColor: '#0B3A82', borderRadius: 16, padding: 20, marginBottom: 12 },
  featuredCatIcon: { width: 48, height: 48, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  featuredCatTitle: { fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 4 },
  featuredCatCount: { fontSize: 12, color: 'rgba(255,255,255,0.6)' },

  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 28 },
  catCard: { width: '47%', backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 0.5, borderColor: '#E5E7EB' },
  catCardIcon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  catCardLabel: { fontSize: 13, fontWeight: '700', color: '#111827', marginBottom: 2 },
  catCardCount: { fontSize: 11, color: '#9CA3AF' },

  collectionsRow: { marginBottom: 20 },
  collectionCard: { width: 160, height: 100, borderRadius: 14, backgroundColor: '#1F2937', marginRight: 12, overflow: 'hidden' },
  collectionOverlay: { flex: 1, padding: 14, justifyContent: 'flex-end' },
  collectionTitle: { fontSize: 14, fontWeight: '700', color: '#fff', marginBottom: 2 },
  collectionSub: { fontSize: 11, color: 'rgba(255,255,255,0.6)' },

  autocomplete: {
    backgroundColor: '#fff', marginHorizontal: 16, marginTop: 4,
    borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 12, elevation: 6, zIndex: 99, position: 'absolute', top: 90, left: 0, right: 0,
  },
  autocompleteItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  autocompleteIcon: { fontSize: 14, opacity: 0.5 },
  autocompleteText: { fontSize: 13, color: '#374151' },

  results: { padding: 16 },
  backToSearch: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  backToSearchText: { fontSize: 13, color: '#1A56DB', fontWeight: '600' },
  filterBar: { marginBottom: 12 },
  filterBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#fff', paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 50, borderWidth: 1, borderColor: '#E5E7EB', marginRight: 8,
  },
  filterBtnIcon: { fontSize: 14 },
  filterBtnText: { fontSize: 12, fontWeight: '600', color: '#374151' },
  activeFilter: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#EBF2FF', paddingHorizontal: 12, paddingVertical: 8,
    borderRadius: 50, marginRight: 8,
  },
  activeFilterText: { fontSize: 12, color: '#1A56DB', fontWeight: '600' },
  removeFilter: { fontSize: 11, color: '#1A56DB' },
  resultCount: { fontSize: 13, color: '#6B7280', marginBottom: 12 },
  noResult: { alignItems: 'center', paddingVertical: 32 },
  noResultIcon: { fontSize: 64, marginBottom: 16 },
  noResultTitle: { fontSize: 17, fontWeight: '700', color: '#111827', marginBottom: 8, textAlign: 'center' },
  noResultDesc: { fontSize: 13, color: '#6B7280', textAlign: 'center', lineHeight: 20, marginBottom: 20 },
  clearFilterBtn: { borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 50, paddingHorizontal: 20, paddingVertical: 10, marginBottom: 24 },
  clearFilterBtnText: { fontSize: 13, color: '#374151' },
  suggestBox: { backgroundColor: '#fff', borderRadius: 16, padding: 20, width: '100%', borderWidth: 0.5, borderColor: '#E5E7EB' },
  suggestTitle: { fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 6 },
  suggestDesc: { fontSize: 12, color: '#6B7280', lineHeight: 18, marginBottom: 14 },
  suggestBtn: { backgroundColor: '#10B981', borderRadius: 50, paddingVertical: 12, alignItems: 'center' },
  suggestBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },


});

export const SearchHistoryScreen = ({ navigation }) => {
  const [history, setHistory] = useState([
    'UI Designer',
    'Frontend Engineer (React)',
    'Product Designer',
    'Data Scientist',
    'Marketing Manager',
  ]);

  const removeItem = (item) => setHistory((prev) => prev.filter((x) => x !== item));
  const clearAll = () => setHistory([]);

  return (
    <View style={historyStyles.container}>
      <View style={historyStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={historyStyles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={historyStyles.title}>Lịch sử tìm kiếm</Text>
        <TouchableOpacity onPress={clearAll}>
          <Text style={historyStyles.clearAll}>Xóa tất cả</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={historyStyles.content} showsVerticalScrollIndicator={false}>
        {history.length === 0 ? (
          <View style={historyStyles.emptyWrap}>
            <Text style={historyStyles.emptyIcon}>🕘</Text>
            <Text style={historyStyles.emptyTitle}>Bạn chưa có lịch sử tìm kiếm</Text>
            <Text style={historyStyles.emptyDesc}>Các từ khóa bạn đã tìm sẽ xuất hiện ở đây để truy cập nhanh hơn.</Text>
          </View>
        ) : (
          <>
            <Text style={historyStyles.sectionTitle}>Gần đây</Text>
            {history.map((item) => (
              <TouchableOpacity
                key={item}
                style={historyStyles.row}
                onPress={() => navigation.navigate('Search')}
              >
                <View style={historyStyles.rowLeft}>
                  <Text style={historyStyles.rowIcon}>🕐</Text>
                  <Text style={historyStyles.rowText}>{item}</Text>
                </View>
                <TouchableOpacity onPress={() => removeItem(item)}>
                  <Text style={historyStyles.rowRemove}>✕</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}

            <View style={historyStyles.tipCard}>
              <Text style={historyStyles.tipTitle}>Mẹo tìm kiếm nhanh</Text>
              <Text style={historyStyles.tipDesc}>Lưu các từ khóa thường dùng để rút ngắn thời gian tìm việc phù hợp.</Text>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
};

const historyStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F6FF' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 54, paddingBottom: 14,
    backgroundColor: '#fff', borderBottomWidth: 0.5, borderBottomColor: '#E5E7EB',
  },
  backIcon: { fontSize: 22, color: '#111827' },
  title: { fontSize: 17, fontWeight: '800', color: '#111827' },
  clearAll: { color: '#1A56DB', fontSize: 13, fontWeight: '600' },
  content: { padding: 16 },
  sectionTitle: { fontSize: 13, color: '#6B7280', marginBottom: 10 },
  row: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 14,
    marginBottom: 8, borderWidth: 0.5, borderColor: '#E5E7EB',
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowIcon: { fontSize: 14, opacity: 0.6 },
  rowText: { fontSize: 13, color: '#374151', fontWeight: '500' },
  rowRemove: { fontSize: 13, color: '#9CA3AF' },
  tipCard: {
    marginTop: 14, backgroundColor: '#EBF2FF', borderRadius: 14, padding: 14,
    borderWidth: 0.5, borderColor: '#DDE8FF',
  },
  tipTitle: { color: '#1A56DB', fontSize: 13, fontWeight: '700', marginBottom: 4 },
  tipDesc: { color: '#374151', fontSize: 12, lineHeight: 18 },
  emptyWrap: { alignItems: 'center', justifyContent: 'center', paddingTop: 90, paddingHorizontal: 24 },
  emptyIcon: { fontSize: 52, marginBottom: 14 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 6, textAlign: 'center' },
  emptyDesc: { fontSize: 12, color: '#6B7280', lineHeight: 18, textAlign: 'center' },
});

export default SearchScreen;
