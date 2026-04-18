import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch
} from 'react-native';
import { Colors, BorderRadius } from '../theme/colors';

const FilterChip = ({ label, active, onPress }) => (
  <TouchableOpacity
    style={[styles.chip, active && styles.chipActive]}
    onPress={onPress}
  >
    <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
  </TouchableOpacity>
);

const RangeSlider = ({ label, min, max, value, onChangeMin, onChangeMax, prefix = '' }) => (
  <View style={styles.rangeWrap}>
    <Text style={styles.rangeLabel}>{label}</Text>
    <View style={styles.rangeTrack}>
      <View style={[styles.rangeActive, { left: '10%', right: '25%' }]} />
    </View>
    <View style={styles.rangeValues}>
      <Text style={styles.rangeValue}>{prefix}{min}</Text>
      <Text style={styles.rangeValue}>{prefix}{max}</Text>
    </View>
  </View>
);

export const FilterBasicScreen = ({ navigation }) => {
  const [jobTypes, setJobTypes] = useState(['Full-time']);
  const [levels, setLevels] = useState(['Junior']);
  const [industries, setIndustries] = useState([]);

  const jobTypeOptions = ['Full-time', 'Part-time', 'Freelance', 'Contract'];
  const levelOptions = ['Intern', 'Junior', 'Mid', 'Senior', 'Director'];
  const industryOptions = [
    { label: 'Công nghệ thông tin', icon: '💻' },
    { label: 'Thiết kế sáng tạo', icon: '🎨' },
    { label: 'Tài chính & Ngân hàng', icon: '💰' },
  ];

  const toggle = (list, setList, val) => {
    setList(list.includes(val) ? list.filter(x => x !== val) : [...list, val]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Bộ lọc</Text>
        <TouchableOpacity onPress={() => { setJobTypes([]); setLevels([]); }}>
          <Text style={styles.resetText}>Đặt lại</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Job Type */}
        <Text style={styles.sectionTitle}>Loại công việc</Text>
        <View style={styles.chipsRow}>
          {jobTypeOptions.map(t => (
            <FilterChip
              key={t} label={t}
              active={jobTypes.includes(t)}
              onPress={() => toggle(jobTypes, setJobTypes, t)}
            />
          ))}
        </View>

        {/* Level */}
        <Text style={styles.sectionTitle}>Cấp bậc</Text>
        <View style={styles.levelsRow}>
          {levelOptions.map((l, i) => (
            <TouchableOpacity
              key={l}
              style={[styles.levelBtn, levels.includes(l) && styles.levelBtnActive]}
              onPress={() => toggle(levels, setLevels, l)}
            >
              <Text style={[styles.levelText, levels.includes(l) && styles.levelTextActive]}>{l}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Industry */}
        <Text style={styles.sectionTitle}>Ngành nghề</Text>
        {industryOptions.map(ind => (
          <TouchableOpacity
            key={ind.label}
            style={[styles.industryRow, industries.includes(ind.label) && styles.industryRowActive]}
            onPress={() => toggle(industries, setIndustries, ind.label)}
          >
            <Text style={styles.industryIcon}>{ind.icon}</Text>
            <Text style={styles.industryLabel}>{ind.label}</Text>
            <View style={[styles.checkBox, industries.includes(ind.label) && styles.checkBoxActive]}>
              {industries.includes(ind.label) && <Text style={styles.checkIcon}>✓</Text>}
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.applyBtn}
          onPress={() => navigation.navigate('Search')}
        >
          <Text style={styles.applyBtnText}>Xem kết quả</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const FilterAdvancedScreen = ({ navigation }) => {
  const [workMode, setWorkMode] = useState('Hybrid');
  const [companySize, setCompanySize] = useState('51-200');
  const [langEn, setLangEn] = useState(true);
  const [langVn, setLangVn] = useState(true);

  const workModes = ['Hybrid', 'Remote', 'Tại văn phòng', 'On-site'];
  const companySizes = ['1-50', '51-200', '201-500', '500+'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Bộ lọc nâng cao</Text>
        <TouchableOpacity><Text style={styles.resetText}>Đặt lại</Text></TouchableOpacity>
      </View>

      {/* Active filters */}
      <View style={styles.activeFilterBar}>
        <Text style={styles.activeFilterLabel}>Đang áp dụng</Text>
        <View style={styles.activeFilterChips}>
          {['Thiết kế', '14 Chứng chỉ +'].map((f, i) => (
            <View key={i} style={styles.activeChip}>
              <Text style={styles.activeChipText}>{f}</Text>
              <Text style={styles.activeChipClose}>✕</Text>
            </View>
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Work Mode */}
        <Text style={styles.sectionTitle}>Hình thức làm việc</Text>
        <View style={styles.chipsRow}>
          {workModes.map(m => (
            <FilterChip key={m} label={m} active={workMode === m} onPress={() => setWorkMode(m)} />
          ))}
        </View>

        {/* Company Size */}
        <Text style={styles.sectionTitle}>Quy mô công ty</Text>
        <View style={styles.chipsRow}>
          {companySizes.map(s => (
            <FilterChip key={s} label={s} active={companySize === s} onPress={() => setCompanySize(s)} />
          ))}
        </View>

        {/* Location */}
        <Text style={styles.sectionTitle}>Yêu cầu ngoại ngữ</Text>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Tiếng Anh (IELTS 6.5+)</Text>
          <Switch value={langEn} onValueChange={setLangEn} trackColor={{ true: Colors.primary }} />
        </View>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Tiếng Nhật (Bản ngữ)</Text>
          <Switch value={langVn} onValueChange={setLangVn} trackColor={{ true: Colors.primary }} />
        </View>

        {/* Application deadline */}
        <Text style={styles.sectionTitle}>Thời gian đăng tuyển</Text>
        <RangeSlider label="" min="0 ngày" max="30 ngày QUA" />

        {/* Salary */}
        <Text style={styles.sectionTitle}>Mức lương (USD)</Text>
        <RangeSlider label="" min="$1,500" max="$4,000" />

        {/* Suggest card */}
        <View style={styles.suggestCard}>
          <Text style={styles.suggestBadge}>GỢI Ý</Text>
          <Text style={styles.suggestTitle}>Các công ty quy mô 500+ đang tuyển Hybrid</Text>
          <Text style={styles.suggestDesc}>Theo tiêu chí</Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.applyBtn} onPress={() => navigation.navigate('Search')}>
          <Text style={styles.applyBtnText}>Xem 1,240 kết quả</Text>
        </TouchableOpacity>
      </View>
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
  resetText: { color: Colors.primary, fontWeight: '600', fontSize: 13 },
  content: { padding: 20 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: Colors.black, marginBottom: 12, marginTop: 20 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 16, paddingVertical: 9,
    borderRadius: 50, borderWidth: 1.5, borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: 13, color: Colors.gray600, fontWeight: '500' },
  chipTextActive: { color: Colors.white, fontWeight: '700' },
  levelsRow: { flexDirection: 'row', gap: 0 },
  levelBtn: {
    flex: 1, paddingVertical: 10, alignItems: 'center',
    borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.white,
    marginRight: -1,
  },
  levelBtnActive: { backgroundColor: Colors.primaryDark, borderColor: Colors.primaryDark, zIndex: 1 },
  levelText: { fontSize: 11, color: Colors.gray600, fontWeight: '600' },
  levelTextActive: { color: Colors.white },
  industryRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.white, borderRadius: 12, padding: 14,
    marginBottom: 8, borderWidth: 1, borderColor: Colors.border,
  },
  industryRowActive: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  industryIcon: { fontSize: 20 },
  industryLabel: { flex: 1, fontSize: 13, color: Colors.gray700, fontWeight: '500' },
  checkBox: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  checkBoxActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  checkIcon: { color: Colors.white, fontSize: 13, fontWeight: '700' },
  activeFilterBar: { backgroundColor: Colors.white, paddingHorizontal: 20, paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  activeFilterLabel: { fontSize: 11, color: Colors.gray400, marginBottom: 8 },
  activeFilterChips: { flexDirection: 'row', gap: 8 },
  activeChip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.primaryDark, borderRadius: 50, paddingHorizontal: 12, paddingVertical: 6 },
  activeChipText: { color: Colors.white, fontSize: 12, fontWeight: '600' },
  activeChipClose: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  switchLabel: { fontSize: 13, color: Colors.gray700 },
  rangeWrap: { marginBottom: 16 },
  rangeLabel: { fontSize: 12, color: Colors.gray500, marginBottom: 10 },
  rangeTrack: { height: 4, backgroundColor: Colors.gray200, borderRadius: 2, position: 'relative' },
  rangeActive: { position: 'absolute', top: 0, height: 4, backgroundColor: Colors.primary, borderRadius: 2 },
  rangeValues: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  rangeValue: { fontSize: 12, color: Colors.gray600, fontWeight: '600' },
  suggestCard: { backgroundColor: Colors.primary, borderRadius: 16, padding: 18, marginTop: 24 },
  suggestBadge: { fontSize: 10, fontWeight: '800', color: Colors.secondary, letterSpacing: 1, marginBottom: 6 },
  suggestTitle: { fontSize: 15, fontWeight: '700', color: Colors.white, marginBottom: 4 },
  suggestDesc: { fontSize: 12, color: 'rgba(255,255,255,0.7)' },
  footer: { backgroundColor: Colors.white, paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32, borderTopWidth: 0.5, borderTopColor: Colors.border },
  applyBtn: { backgroundColor: Colors.primary, borderRadius: 50, paddingVertical: 15, alignItems: 'center' },
  applyBtnText: { color: Colors.white, fontWeight: '700', fontSize: 15 },
});
