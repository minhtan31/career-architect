import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Colors } from '../theme/colors';

export const LocationSelectScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('Hồ Chí Minh');

  const featured = [
    { name: 'Hồ Chí Minh', img: '🌆', count: '4,580+' },
    { name: 'Hà Nội', img: '🏛️', count: '3,210+' },
    { name: 'Đà Nẵng', img: '🌊', count: '890+' },
  ];
  const others = ['Bình Dương', 'Cần Thơ', 'Hải Phòng'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Chọn địa điểm</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.heroBox}>
        <Text style={styles.heroEmoji}>🗺️</Text>
        <Text style={styles.heroTitle}>Khám phá cơ hội mới tại đâu?</Text>
        <Text style={styles.heroSub}>Chọn tỉnh/thành phố bạn muốn làm việc.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.gpsBtn}>
          <Text style={styles.gpsIcon}>📍</Text>
          <Text style={styles.gpsText}>Sử dụng vị trí hiện tại</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Thành phố phổ biến</Text>
        <Text style={styles.sectionSub}>ĐANG CẬP NHẬT</Text>

        <View style={styles.featuredGrid}>
          {featured.map(city => (
            <TouchableOpacity
              key={city.name}
              style={[styles.cityCard, selected === city.name && styles.cityCardActive]}
              onPress={() => setSelected(city.name)}
            >
              <Text style={styles.cityImg}>{city.img}</Text>
              <Text style={[styles.cityName, selected === city.name && styles.cityNameActive]}>{city.name}</Text>
              <Text style={[styles.cityCount, selected === city.name && { color: 'rgba(255,255,255,0.8)' }]}>{city.count}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Khu vực khác</Text>
        {others.map(city => (
          <TouchableOpacity
            key={city}
            style={[styles.cityRow, selected === city && styles.cityRowActive]}
            onPress={() => setSelected(city)}
          >
            <Text style={styles.cityRowIcon}>📍</Text>
            <Text style={styles.cityRowName}>{city}</Text>
            {selected === city && <Text style={styles.cityRowCheck}>✓</Text>}
          </TouchableOpacity>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.continueBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.continueBtnText}>Tiếp tục →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const SalarySelectScreen = ({ navigation }) => {
  const [minSalary, setMinSalary] = useState(25);
  const [maxSalary, setMaxSalary] = useState(45);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Mức lương mong muốn</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.heroTitle}>Xác định giá trị bạn đáng được nhận!</Text>
        <Text style={styles.heroSub}>Nói với chúng tôi khoảng lương bạn kỳ vọng, để chúng tôi tìm những cơ hội phù hợp nhất.</Text>

        {/* Salary display */}
        <View style={styles.salaryDisplay}>
          <Text style={styles.salaryLabel}>KHOẢNG LƯƠNG MỤC TIÊU</Text>
          <Text style={styles.salaryRange}>{minSalary} - {maxSalary}</Text>
          <Text style={styles.salaryUnit}>Triệu VNĐ</Text>
        </View>

        {/* Track */}
        <View style={styles.trackWrap}>
          <View style={styles.track}>
            <View style={[styles.trackActive, { left: `${(minSalary/100)*100}%`, right: `${100 - (maxSalary/100)*100}%` }]} />
            <TouchableOpacity style={[styles.thumb, { left: `${(minSalary/100)*100}%` }]} />
            <TouchableOpacity style={[styles.thumb, { left: `${(maxSalary/100)*100}%` }]} />
          </View>
        </View>

        {/* Quick adjustments */}
        {[
          { label: '< 1tr/h', sublabel: '0-1 triệu/giờ' },
          { label: '< 25tr', sublabel: 'Dưới 25 triệu/tháng' },
          { label: '> 25tr', sublabel: 'Trên 25 triệu/tháng' },
        ].map((opt, i) => (
          <TouchableOpacity key={i} style={styles.salaryOption}>
            <Text style={styles.salaryOptionLabel}>{opt.label}</Text>
            <Text style={styles.salaryOptionSub}>{opt.sublabel}</Text>
          </TouchableOpacity>
        ))}

        {/* Market info */}
        <View style={styles.marketCard}>
          <View style={styles.marketRow}>
            <View style={styles.marketItem}>
              <Text style={styles.marketNum}>32.5tr</Text>
              <Text style={styles.marketLabel}>Trung bình</Text>
            </View>
            <View style={styles.marketDivider} />
            <View style={styles.marketItem}>
              <Text style={styles.marketNum}>Vừa phải</Text>
              <Text style={styles.marketLabel}>Độ cạnh tranh</Text>
            </View>
          </View>
          <Text style={styles.marketTitle}>Xu hướng thị trường</Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.continueBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.continueBtnText}>Lưu và tìm kiếm việc làm →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const JobTypeSelectScreen = ({ navigation }) => {
  const [selected, setSelected] = useState([]);
  const types = [
    { id: 'fulltime', label: 'Toàn thời gian', icon: '💼', desc: 'Làm việc 8 tiếng/ngày, 5 ngày/tuần' },
    { id: 'parttime', label: 'Bán thời gian', icon: '⏰', desc: 'Linh hoạt theo lịch của bạn' },
    { id: 'freelance', label: 'Freelance', icon: '🌐', desc: 'Dự án ngắn hạn, tự do' },
    { id: 'internship', label: 'Thực tập', icon: '🎓', desc: 'Học hỏi và tích lũy kinh nghiệm' },
  ];
  const toggle = (id) => setSelected(selected.includes(id) ? selected.filter(x => x !== id) : [...selected, id]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Định hướng công việc</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.heroTitle}>Chọn loại công việc phù hợp</Text>
        <Text style={styles.heroSub}>Chọn loại công việc phù hợp với lịch làm việc, sự nghiệp và phong cách sống của bạn.</Text>

        {types.map(type => (
          <TouchableOpacity
            key={type.id}
            style={[styles.typeCard, selected.includes(type.id) && styles.typeCardActive]}
            onPress={() => toggle(type.id)}
          >
            <Text style={styles.typeIcon}>{type.icon}</Text>
            <View style={styles.typeInfo}>
              <Text style={[styles.typeLabel, selected.includes(type.id) && styles.typeLabelActive]}>{type.label}</Text>
              <Text style={[styles.typeDesc, selected.includes(type.id) && { color: 'rgba(255,255,255,0.8)' }]}>{type.desc}</Text>
            </View>
            <View style={[styles.checkBox, selected.includes(type.id) && styles.checkBoxActive]}>
              {selected.includes(type.id) && <Text style={styles.checkIcon}>✓</Text>}
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueBtn, selected.length === 0 && { opacity: 0.4 }]}
          disabled={selected.length === 0}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.continueBtnText}>Tiếp tục →</Text>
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
  heroBox: { backgroundColor: Colors.white, padding: 24, alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  heroEmoji: { fontSize: 48, marginBottom: 12 },
  heroTitle: { fontSize: 18, fontWeight: '800', color: Colors.black, textAlign: 'center', marginBottom: 6, paddingHorizontal: 16 },
  heroSub: { fontSize: 13, color: Colors.gray500, textAlign: 'center', lineHeight: 20 },
  content: { padding: 20 },
  gpsBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: Colors.primaryLight, borderRadius: 12, padding: 14, marginBottom: 20,
  },
  gpsIcon: { fontSize: 18 },
  gpsText: { color: Colors.primary, fontWeight: '600', fontSize: 13 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: Colors.black, marginBottom: 4 },
  sectionSub: { fontSize: 10, color: Colors.gray400, letterSpacing: 1, marginBottom: 12 },
  featuredGrid: { flexDirection: 'row', gap: 10, marginBottom: 20, flexWrap: 'wrap' },
  cityCard: {
    flex: 1, minWidth: '28%', backgroundColor: Colors.white, borderRadius: 14,
    padding: 14, alignItems: 'center', borderWidth: 1, borderColor: Colors.border,
  },
  cityCardActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  cityImg: { fontSize: 28, marginBottom: 6 },
  cityName: { fontSize: 12, fontWeight: '700', color: Colors.black, textAlign: 'center', marginBottom: 2 },
  cityNameActive: { color: Colors.white },
  cityCount: { fontSize: 10, color: Colors.gray400 },
  cityRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.white, borderRadius: 12, padding: 14, marginBottom: 8,
    borderWidth: 1, borderColor: Colors.border,
  },
  cityRowActive: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  cityRowIcon: { fontSize: 16 },
  cityRowName: { flex: 1, fontSize: 13, color: Colors.gray700, fontWeight: '500' },
  cityRowCheck: { fontSize: 16, color: Colors.primary, fontWeight: '700' },
  footer: { backgroundColor: Colors.white, paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32, borderTopWidth: 0.5, borderTopColor: Colors.border },
  continueBtn: { backgroundColor: Colors.primary, borderRadius: 50, paddingVertical: 15, alignItems: 'center' },
  continueBtnText: { color: Colors.white, fontWeight: '700', fontSize: 15 },
  salaryDisplay: { backgroundColor: Colors.primaryDark, borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 28 },
  salaryLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', letterSpacing: 1, marginBottom: 8 },
  salaryRange: { fontSize: 40, fontWeight: '900', color: Colors.white, lineHeight: 48 },
  salaryUnit: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  trackWrap: { paddingHorizontal: 10, marginBottom: 28 },
  track: { height: 4, backgroundColor: Colors.gray200, borderRadius: 2, position: 'relative', marginVertical: 16 },
  trackActive: { position: 'absolute', top: 0, height: 4, backgroundColor: Colors.primary, borderRadius: 2 },
  thumb: { position: 'absolute', top: -8, width: 20, height: 20, borderRadius: 10, backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.primary, marginLeft: -10 },
  salaryOption: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: Colors.white, borderRadius: 12, padding: 14, marginBottom: 8,
    borderWidth: 1, borderColor: Colors.border,
  },
  salaryOptionLabel: { fontSize: 14, fontWeight: '700', color: Colors.black },
  salaryOptionSub: { fontSize: 12, color: Colors.gray400 },
  marketCard: { backgroundColor: Colors.white, borderRadius: 16, padding: 16, marginTop: 8, borderWidth: 0.5, borderColor: Colors.border },
  marketRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  marketItem: { flex: 1, alignItems: 'center' },
  marketNum: { fontSize: 20, fontWeight: '800', color: Colors.primary },
  marketLabel: { fontSize: 11, color: Colors.gray400, marginTop: 2 },
  marketDivider: { width: 1, height: 40, backgroundColor: Colors.border },
  marketTitle: { fontSize: 13, fontWeight: '600', color: Colors.gray700 },
  typeCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: Colors.white, borderRadius: 16, padding: 18, marginBottom: 12,
    borderWidth: 1.5, borderColor: Colors.border,
  },
  typeCardActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  typeIcon: { fontSize: 28 },
  typeInfo: { flex: 1 },
  typeLabel: { fontSize: 15, fontWeight: '700', color: Colors.black, marginBottom: 3 },
  typeLabelActive: { color: Colors.white },
  typeDesc: { fontSize: 12, color: Colors.gray500 },
  checkBox: { width: 24, height: 24, borderRadius: 7, borderWidth: 1.5, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  checkBoxActive: { backgroundColor: Colors.white, borderColor: Colors.white },
  checkIcon: { color: Colors.primary, fontSize: 13, fontWeight: '700' },
});
