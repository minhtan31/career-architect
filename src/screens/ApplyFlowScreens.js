import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Dimensions
} from 'react-native';
import { Colors } from '../theme/colors';
import { jobs } from '../data/mockData';

const { width } = Dimensions.get('window');

// ===================== APPLY SCREEN (Full 10-step flow) =====================
export const ApplyScreen = ({ navigation, route }) => {
  const job = route?.params?.job || jobs[0];
  const [step, setStep] = useState(1);
  const [selectedCV, setSelectedCV] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(65);
  const [coverLetter, setCoverLetter] = useState(
    'Kính gửi Bộ phận Tuyển dụng Nexus Tech Solutions,\n\nTôi viết thư này để bày tỏ sự quan tâm sâu sắc của mình đối với vị trí Senior Product Designer. Với hơn 8 năm kinh nghiệm trong việc thiết kế các giải pháp SaaS phức tạp và sự đam mê trong việc tối ưu hóa trải nghiệm người dùng qua trên dữ liệu, tôi tin rằng mình có thể đóng góp giá trị ngay lập tức cho đội ngũ sản phẩm của quý công ty.'
  );
  const [formData, setFormData] = useState({
    position: 'UI/UX Designer',
    name: 'Nguyễn Văn A',
    email: 'example@career.com',
    phone: '090 123 4567',
    address: 'Quận 1, TP. Hồ Chí Minh',
    about: 'Tôi là nghề gốc vẽ kinh nghiệm và kĩ năng sở trường, có nhiều năm làm việc trong lĩnh vực UI/UX...',
  });

  const cvFiles = [
    { name: 'Product_Designer_Final_2026.pdf', date: 'Đã cập nhật: 15 tháng 10, 2026' },
    { name: 'Senior UX Researcher_V3.pdf', date: 'Đã cập nhật: 02 tháng 09, 2026' },
    { name: 'General_Portfolio_Fullstack.pdf', date: 'Đã cập nhật: 28 tháng 05, 2026' },
  ];

  const safeSalary = job.salary || '$140k - $180k';
  const safeMatch = Number.isFinite(Number(job.matchScore)) ? Number(job.matchScore) : 85;

  // ===== STEP 1: Nhấn Apply (Frame 41) =====
  const renderStep1 = () => (
    <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
      {/* Header card */}
      <View style={s.stepHeader}>
        <View>
          <Text style={s.stepNumber}>1. Nhấn Apply</Text>
          <Text style={s.stepDesc}>Xem lại tóm tắt của bạn trước khi tiếp tục</Text>
        </View>
        <View style={s.robotIcon}>
          <Text style={{ fontSize: 20 }}>🤖</Text>
        </View>
      </View>

      {/* Position card */}
      <View style={s.positionCard}>
        <Text style={s.posLabel}>VỊ TRÍ</Text>
        <Text style={s.posTitle}>{job.title || 'Senior Product Designer'}</Text>
        <Text style={s.posCompany}>{job.company || 'Stark Industries'} • {job.location || 'Remote'}</Text>
      </View>

      {/* Salary card */}
      <View style={s.salaryCard}>
        <Text style={{ fontSize: 16 }}>💰</Text>
        <View>
          <Text style={s.salaryAmount}>{safeSalary}</Text>
          <Text style={s.salaryLabel}>Mức lương cơ bản hàng năm</Text>
        </View>
      </View>

      {/* Match score */}
      <View style={s.matchCard}>
        <View style={s.matchCircle}>
          <Text style={s.matchPct}>{safeMatch}%</Text>
        </View>
        <View>
          <Text style={s.matchTitle}>Độ phù hợp</Text>
          <Text style={s.matchSub}>Xác suất cao</Text>
        </View>
      </View>

      {/* Tags */}
      <View style={s.tagsRow}>
        <View style={s.tag}><Text style={s.tagIcon}>⏰</Text><Text style={s.tagText}>Toàn thời gian</Text></View>
        <View style={s.tag}><Text style={s.tagIcon}>🌐</Text><Text style={s.tagText}>Tiếng Anh</Text></View>
      </View>

      {/* Apply button */}
      <TouchableOpacity style={s.primaryBtn} onPress={() => setStep(2)}>
        <Text style={s.primaryBtnText}>Nộp đơn ứng tuyển  ▷</Text>
      </TouchableOpacity>

      <Text style={s.footerNote}>
        Bằng cách nhấn 'Nộp đơn ứng tuyển', bạn đồng ý chia sẻ hồ sơ chuyên môn của mình với đội ngũ tuyển dụng.
      </Text>
    </ScrollView>
  );

  // ===== STEP 2: Chọn CV (Frame 42) =====
  const renderStep2 = () => (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={s.stepTitle}>2. Chọn CV</Text>
        <Text style={s.stepSubtitle}>Chọn bản thiết kế sự nghiệp tốt nhất để ứng tuyển vào vị trí này.</Text>

        {cvFiles.map((cv, i) => (
          <TouchableOpacity
            key={i}
            style={[s.cvCard, selectedCV === i && s.cvCardActive]}
            onPress={() => setSelectedCV(i)}
          >
            <View style={[s.cvIconWrap, selectedCV === i && { backgroundColor: '#EBF2FF' }]}>
              <Text style={{ fontSize: 22 }}>📄</Text>
            </View>
            <View style={s.cvInfo}>
              <Text style={[s.cvName, selectedCV === i && { color: '#1A56DB' }]}>{cv.name}</Text>
              <Text style={s.cvDate}>{cv.date}</Text>
            </View>
            <View style={[s.radioOuter, selectedCV === i && s.radioActive]}>
              {selectedCV === i && <View style={s.radioInner} />}
            </View>
          </TouchableOpacity>
        ))}

        {/* Upload new */}
        <TouchableOpacity style={s.uploadNewBtn} onPress={() => setStep(3)}>
          <Text style={s.uploadNewIcon}>⊕</Text>
          <Text style={s.uploadNewText}>Tải lên CV mới</Text>
        </TouchableOpacity>

        {/* AI suggestion */}
        <View style={s.aiBox}>
          <Text style={s.aiTitle}>✨ Gợi ý từ AI</Text>
          <Text style={s.aiText}>
            Dựa trên mô tả công việc, bản CV này có tỷ lệ tương thích cao nhất (94%) với các kỹ năng thiết kế hệ thống của bạn.
          </Text>
        </View>

        <TouchableOpacity style={s.primaryBtn} onPress={() => setStep(6)}>
          <Text style={s.primaryBtnText}>Tiếp tục ứng tuyển</Text>
        </TouchableOpacity>
      </ScrollView>

    </View>
  );

  // ===== STEP 3: Upload CV (Frame 43) =====
  const renderStep3 = () => (
    <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
      <Text style={s.stepProgress}>BƯỚC 2 TRÊN 3</Text>
      <Text style={s.stepTitleLarge}>Tải CV lên</Text>
      <Text style={s.stepSubtitle}>
        Công cụ AI của chúng tôi sẽ phân tích kinh nghiệm để đề xuất lộ trình phát triển riêng cho bạn.
      </Text>

      {/* Upload area */}
      <View style={s.uploadArea}>
        <View style={s.uploadIconCircle}>
          <Text style={{ fontSize: 28 }}>⬆️</Text>
        </View>
        <Text style={s.uploadTitle}>Kéo và thả tệp của bạn tại đây</Text>
        <Text style={s.uploadDesc}>Hỗ trợ định dạng PDF, DOCX hoặc RTF. Kích thước tối đa 10MB.</Text>
        <TouchableOpacity style={s.browseBtn}>
          <Text style={s.browseBtnText}>📁 Duyệt tệp</Text>
        </TouchableOpacity>
      </View>

      {/* Privacy */}
      <View style={s.privacyRow}>
        <Text style={{ fontSize: 16 }}>🔒</Text>
        <View style={{ flex: 1 }}>
          <Text style={s.privacyTitle}>Quyền riêng tư là trên hết</Text>
          <Text style={s.privacyDesc}>Tài liệu của bạn được mã hóa và chỉ nhà tuyển dụng được bạn cho phép mới có thể tiếp cận.</Text>
        </View>
      </View>

      {/* Smart analysis */}
      <View style={s.smartRow}>
        <Text style={{ fontSize: 16 }}>✨</Text>
        <View style={{ flex: 1 }}>
          <Text style={s.privacyTitle}>Phân tích thông minh</Text>
          <Text style={s.privacyDesc}>Tự động nhận diện kỹ năng và kinh nghiệm.</Text>
        </View>
      </View>

      {/* Progress */}
      <View style={s.progressSection}>
        <View style={s.progressHeader}>
          <Text style={s.progressLabel}>ĐỘ HOÀN THIỆN HỒ SƠ</Text>
          <Text style={s.progressPct}>{uploadProgress}%</Text>
        </View>
        <View style={s.progressBg}>
          <View style={[s.progressFill, { width: `${uploadProgress}%` }]} />
        </View>
        <Text style={s.progressNote}>Mẹo: Tải lên CV đầy đủ giúp tăng tỷ lệ xếp hạng ở mức tuyển.</Text>
      </View>

      <View style={s.twoButtons}>
        <TouchableOpacity style={s.secondaryBtn} onPress={() => setStep(2)}>
          <Text style={s.secondaryBtnText}>Bỏ qua</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[s.primaryBtn, { flex: 1 }]} onPress={() => setStep(4)}>
          <Text style={s.primaryBtnText}>Tiếp tục</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  // ===== STEP 4: Tạo CV mới (Frame 44) =====
  const renderStep4 = () => (
    <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
      <Text style={s.stepTitleLarge}>Thông tin cá nhân</Text>

      <Text style={s.fieldLabel}>VỊ TRÍ ỨNG TUYỂN</Text>
      <TextInput style={s.input} value={formData.position} onChangeText={v => setFormData({...formData, position: v})} />

      <Text style={s.fieldLabel}>VỊ TRÍ ỨNG TUYỂN</Text>
      <TextInput style={s.input} value={formData.name} onChangeText={v => setFormData({...formData, name: v})} />

      <Text style={s.fieldLabel}>EMAIL LIÊN HỆ</Text>
      <TextInput style={s.input} value={formData.email} onChangeText={v => setFormData({...formData, email: v})} />

      <Text style={s.fieldLabel}>SỐ ĐIỆN THOẠI</Text>
      <TextInput style={s.input} value={formData.phone} onChangeText={v => setFormData({...formData, phone: v})} />

      <Text style={s.fieldLabel}>ĐỊA CHỈ</Text>
      <TextInput style={s.input} value={formData.address} onChangeText={v => setFormData({...formData, address: v})} />

      <Text style={s.fieldLabel}>GIỚI THIỆU BẢN THÂN</Text>
      <TextInput style={[s.input, s.textArea]} multiline value={formData.about} onChangeText={v => setFormData({...formData, about: v})} />

      {/* Education */}
      <Text style={s.sectionLabel}>Học vấn  <Text style={s.sectionLabelSub}>Thêm trường học</Text></Text>
      <TextInput style={s.input} placeholder="Tên trường học" placeholderTextColor="#9CA3AF" />
      <TextInput style={s.input} placeholder="Chuyên ngành" placeholderTextColor="#9CA3AF" />
      <TextInput style={s.input} placeholder="Thời gian bắt đầu" placeholderTextColor="#9CA3AF" />
      <TextInput style={s.input} placeholder="Thời gian kết nghiệp" placeholderTextColor="#9CA3AF" />

      <TouchableOpacity style={s.primaryBtn} onPress={() => setStep(5)}>
        <Text style={s.primaryBtnText}>Lưu và Tiếp tục</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.outlineBtn} onPress={() => setStep(5)}>
        <Text style={s.outlineBtnText}>Xem trước CV</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  // ===== STEP 5: Preview CV (Frame 45) =====
  const renderStep5 = () => (
    <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
      {/* CV Nav */}
      <View style={s.cvNavRow}>
        <Text style={s.cvNavLabel}>Xem trước CV</Text>
        <View style={s.cvNavDots}>
          <View style={[s.cvNavDot, s.cvNavDotActive]} />
          <View style={s.cvNavDot} />
          <View style={s.cvNavDot} />
        </View>
      </View>

      {/* Architecture badges */}
      <View style={s.archRow}>
        <Text style={s.archLabel}>Kiến trúc sư UX Cấp cao</Text>
        <View style={s.archBadge}><Text style={s.archBadgeText}>UI/UX</Text></View>
      </View>
      <Text style={s.archSub}>Cập nhật 3 giờ trước.</Text>

      {/* Skills */}
      <View style={s.skillRow}>
        <View style={s.skillItem}><Text style={s.skillIcon}>📊</Text><Text style={s.skillText}>84/100 - Xuất sắc.</Text></View>
        <View style={s.skillItem}><Text style={s.skillIcon}>📊</Text><Text style={s.skillText}>84/100 - Xuất sắc.</Text></View>
      </View>

      {/* Version history */}
      <Text style={s.sectionLabel}>LỊCH SỬ PHIÊN BẢN</Text>
      <View style={s.versionItem}>
        <Text style={s.versionIcon}>📋</Text>
        <View style={{ flex: 1 }}>
          <Text style={s.versionName}>v2.4 - Tech Focused</Text>
          <Text style={s.versionDate}>Đang hoạt động</Text>
        </View>
      </View>
      <View style={s.versionItem}>
        <Text style={s.versionIcon}>📋</Text>
        <View style={{ flex: 1 }}>
          <Text style={s.versionName}>v2.3 - Creative Variant</Text>
          <Text style={s.versionDate}>Cũ hơn</Text>
        </View>
      </View>

      {/* Link share */}
      <View style={s.linkShareBox}>
        <Text style={s.linkShareTitle}>Liên kết chia sẻ</Text>
        <Text style={s.linkShareDesc}>Tạo liên kết xem công khai truy cập tuyển dụng. Theo dõi lượt xem theo thời gian thực. Tùy chỉnh nghiệm kỹ thuật hiện...</Text>
      </View>

      <TouchableOpacity style={s.primaryBtn} onPress={() => setStep(6)}>
        <Text style={s.primaryBtnText}>Tiếp tục</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  // ===== STEP 6: Thư xin việc (Frame 46) =====
  const renderStep6 = () => (
    <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={s.coverBadge}><Text style={s.coverBadgeText}>✉️ ĐƠN ỨNG TUYỂN</Text></View>
      <Text style={s.stepTitleLarge}>Thư xin việc</Text>
      <Text style={s.stepSubtitle}>Tạo một ấn tượng mạnh mẽ ban đầu. Hãy chia sẻ câu chuyện chuyên môn và lý do bạn là mảnh ghép hoàn hảo cho vị trí này.</Text>

      <Text style={s.fieldLabel}>NỘI DUNG THƯ</Text>
      <View style={s.letterBox}>
        <Text style={s.letterHint}>Kính gửi ban tuyển dụng...</Text>
        <TextInput style={s.letterInput} multiline value={coverLetter} onChangeText={setCoverLetter} placeholder="Viết thư xin việc..." placeholderTextColor="#9CA3AF" />
        <Text style={s.letterCount}>Khoảng 500-1000 từ lý tưởng nhất.</Text>
      </View>

      <View style={s.twoButtons}>
        <TouchableOpacity style={s.secondaryBtn}><Text style={s.secondaryBtnText}>Lưu nháp</Text></TouchableOpacity>
        <TouchableOpacity style={[s.primaryBtn, { flex: 1 }]} onPress={() => setStep(7)}>
          <Text style={s.primaryBtnText}>Gửi hồ sơ →</Text>
        </TouchableOpacity>
      </View>

      {/* Tip card */}
      <View style={s.tipCard}>
        <Text style={s.tipIcon}>💡</Text>
        <View style={{ flex: 1 }}>
          <Text style={s.tipTitle}>Mẹo hay cho bạn</Text>
          <Text style={s.tipDesc}>Cá nhân hóa thư của bạn bằng cách đề cập cụ thể đến sứ án hoặc giá trị cụ thể của công ty.</Text>
        </View>
      </View>

      {/* Position card */}
      <View style={s.posCardSmall}>
        <Text style={s.posCardLabel}>Dành cho vị trí</Text>
        <View style={s.posCardRow}>
          <View style={s.posCardIcon}><Text style={{ fontSize: 16 }}>💼</Text></View>
          <View>
            <Text style={s.posCardTitle}>Senior Product Designer</Text>
            <Text style={s.posCardSub}>TechVanguard Studio</Text>
          </View>
        </View>
        <View style={s.posCardStatus}>
          <Text style={s.posCardStatusDot}>●</Text>
          <Text style={s.posCardStatusText}>Đang ứng tuyển</Text>
        </View>
      </View>
    </ScrollView>
  );

  // ===== STEP 7: Xác nhận ứng tuyển (Frame 47) =====
  const renderStep7 = () => (
    <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={s.reviewBadge}><Text style={s.reviewBadgeText}>ĐANG XEM XÉT HỒ SƠ</Text></View>
      <View style={s.reviewJobCard}>
        <View style={s.reviewJobIcon}><Text style={{ fontSize: 22 }}>📋</Text></View>
        <View>
          <Text style={s.reviewJobTitle}>Senior Product Designer</Text>
          <Text style={s.reviewJobCompany}>Nexus Tech Solutions •</Text>
          <Text style={s.reviewJobLoc}>TP. Hồ Chí Minh</Text>
        </View>
      </View>

      <Text style={s.reviewSection}>📎 Hồ sơ ứng tuyển (CV)</Text>
      <View style={s.reviewFileCard}>
        <Text style={{ fontSize: 18 }}>📄</Text>
        <View style={{ flex: 1 }}>
          <Text style={s.reviewFileName}>Tran_Minh_Hoang_Portfolio_2026.pdf</Text>
          <Text style={s.reviewFileMeta}>Updated: 15 Oct, 2023 • 2.4 MB</Text>
        </View>
      </View>

      <Text style={s.reviewSection}>📝 Thư giới thiệu</Text>
      <View style={s.reviewLetterPreview}>
        <Text style={s.reviewLetterText} numberOfLines={6}>{coverLetter}</Text>
      </View>

      {/* Ready card */}
      <View style={s.readyCard}>
        <Text style={s.readyTitle}>Sẵn sàng nộp đơn?</Text>
        <Text style={s.readyDesc}>Vui lòng kiểm tra lại tất cả thông tin. Sau khi gửi, bạn cần thời gian để chỉnh sửa hồ sơ an.</Text>
        <View style={s.readyChecks}>
          <Text style={s.readyCheck}>✅ Thông tin liên lạc đã cập nhật</Text>
          <Text style={s.readyCheck}>✅ CV xác nhất mới nhất</Text>
        </View>
        <TouchableOpacity style={s.greenBtn} onPress={() => setStep(8)}>
          <Text style={s.greenBtnText}>Gửi ứng tuyển ngay</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  // ===== STEP 8: Apply thành công (Frame 48) =====
  const renderStep8 = () => (
    <ScrollView contentContainerStyle={[s.scrollContent, { alignItems: 'center' }]} showsVerticalScrollIndicator={false}>
      <View style={s.successCircle}>
        <Text style={{ fontSize: 44 }}>✅</Text>
      </View>
      <Text style={s.successTitle}>Hồ sơ của bạn{'\n'}đã được gửi đi!</Text>
      <Text style={s.successDesc}>Tuyệt vời! Hồ sơ của bạn đã được chuyển đến bộ phận tuyển dụng. Chúng tôi sẽ thông báo cho bạn khi có cập nhật mới.</Text>

      <View style={s.successInfo}>
        <Text style={s.successInfoLabel}>VỊ TRÍ ỨNG TUYỂN</Text>
        <Text style={s.successInfoValue}>Senior UX Architect</Text>
      </View>
      <View style={s.successInfo}>
        <Text style={s.successInfoLabel}>BƯỚC TIẾP THEO</Text>
        <Text style={s.successInfoValue}>Giai đoạn xét duyệt</Text>
      </View>

      <View style={s.successCompanyCard}>
        <View style={s.successCompanyIcon}><Text style={{ fontSize: 20 }}>🏢</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={s.successCompanyName}>Aetheric Dynamics Corp.</Text>
          <Text style={s.successCompanyId}>Mã hồ sơ #AD-8642-X0</Text>
        </View>
        <Text style={s.successCompanyStatus}>Đang chờ hoàn tất</Text>
      </View>

      <TouchableOpacity style={[s.primaryBtn, { width: '100%' }]} onPress={() => setStep(10)}>
        <Text style={s.primaryBtnText}>Theo dõi trạng thái ứng tuyển →</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.secondaryBtn} onPress={() => navigation.navigate('MainApp')}>
        <Text style={s.secondaryBtnText}>Quay lại Khám phá 😊</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  // ===== STEP 9: Ứng tuyển thất bại (Frame 49) =====
  const renderStep9 = () => (
    <ScrollView contentContainerStyle={[s.scrollContent, { alignItems: 'center' }]} showsVerticalScrollIndicator={false}>
      <View style={s.failCircle}>
        <Text style={{ fontSize: 44 }}>❌</Text>
      </View>
      <Text style={s.failTitle}>Ứng tuyển thất bại</Text>
      <Text style={s.failDesc}>Đã xảy ra lỗi trong quá trình gửi hồ sơ. Đừng lo lắng, dữ liệu của bạn vẫn được bảo toàn.</Text>

      {[
        { icon: '📡', title: 'Kết nối không ổn định', desc: 'Vui lòng kiểm tra lại đường truyền WiFi hoặc dữ liệu di động của bạn.' },
        { icon: '📦', title: 'Tệp tài quá lớn', desc: 'Kết thước CV của bạn vượt quát 10MB. Hãy xem lại hoặc sử dụng định dạng PDF.' },
        { icon: '⏰', title: 'Hết thời gian yêu cầu', desc: 'Máy chủ phản hồi không thể. Vui lòng thử lại sau.' },
      ].map((err, i) => (
        <View key={i} style={s.errorCard}>
          <Text style={{ fontSize: 18 }}>{err.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.errorCardTitle}>{err.title}</Text>
            <Text style={s.errorCardDesc}>{err.desc}</Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={[s.primaryBtn, { width: '100%' }]} onPress={() => setStep(7)}>
        <Text style={s.primaryBtnText}>🔄 Thử lại ngay</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.secondaryBtn} onPress={() => navigation.navigate('MainApp')}>
        <Text style={s.secondaryBtnText}>Quay về trang chủ</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  // ===== STEP 10: Lịch sử ứng tuyển (Frame 50) =====
  const renderStep10 = () => {
    const tabs = ['Tất cả', 'Đang xem xét', 'Phỏng vấn'];
    const apps = [
      { company: 'Fintech Solutions', position: 'Senior UI Designer', match: '85% tương thích', status: 'ĐANG XEM XÉT', sColor: '#1A56DB', time: '3 ngày trước', logo: '🏦' },
      { company: 'Green Future Inc.', position: 'Creative Director', match: '60 LỰA CHỌN', status: 'ĐÃ LỰA CHỌN', sColor: '#10B981', time: '1 tuần trước', logo: '🌱' },
      { company: 'Vanguard Studio', position: 'Lead Architect', match: 'YÊU CẦU', status: 'YÊU CẦU', sColor: '#9CA3AF', time: '2 tuần trước', logo: '🏗️' },
    ];
    return (
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={s.historyTitle}>Lịch sử ứng tuyển</Text>
        <Text style={s.historyDesc}>Theo dõi hành trình sự nghiệp và các cơ hội tuyển chọn đạt được.</Text>
        <View style={s.chartCard}>
          <Text style={s.chartLabel}>ĐỘ TƯƠNG THÍCH</Text>
          <Text style={s.chartPct}>87%</Text>
          <View style={s.chartBars}>
            {[60, 75, 85, 55, 90, 70, 80].map((h, i) => (
              <View key={i} style={[s.chartBar, { height: h * 0.6, backgroundColor: i === 4 ? '#10B981' : i === 3 ? '#EF4444' : '#1A56DB' }]} />
            ))}
          </View>
        </View>
        <View style={s.filterTabs}>
          {tabs.map((tab, i) => (
            <TouchableOpacity key={i} style={[s.filterTab, i === 0 && s.filterTabActive]}>
              <Text style={[s.filterTabText, i === 0 && s.filterTabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {apps.map((app, i) => (
          <View key={i} style={s.appCard}>
            <View style={s.appCardHeader}>
              <View style={s.appLogo}><Text style={{ fontSize: 20 }}>{app.logo}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={s.appPosition}>{app.position}</Text>
                <Text style={s.appCompany}>{app.company}</Text>
              </View>
              <View style={[s.appStatusBadge, { backgroundColor: app.sColor + '20' }]}>
                <Text style={[s.appStatusText, { color: app.sColor }]}>{app.status}</Text>
              </View>
            </View>
            <Text style={s.appMatch}>{app.match} • {app.time}</Text>
          </View>
        ))}
        <View style={{ height: 60 }} />
      </ScrollView>
    );
  };

  // Main header
  const getHeaderTitle = () => {
    const titles = {
      1: 'Career Portfolio', 2: 'Career Portfolio', 3: 'Career Portfolio',
      4: '4. Tạo CV mới', 5: 'Xem trước CV', 6: '6. Thư xin việc',
      7: '7. Xác nhận ứng tuyển', 8: '8. Ứng tuyến thành công',
      9: 'Career Vision', 10: 'Career Vision',
    };
    return titles[step] || 'Career Portfolio';
  };

  return (
    <View style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : navigation.goBack()}>
          <Text style={s.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={s.headerTitle}>{getHeaderTitle()}</Text>
        <View style={s.headerAvatar}>
          <Text style={{ fontSize: 14 }}>👤</Text>
        </View>
      </View>

      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
      {step === 4 && renderStep4()}
      {step === 5 && renderStep5()}
      {step === 6 && renderStep6()}
      {step === 7 && renderStep7()}
      {step === 8 && renderStep8()}
      {step === 9 && renderStep9()}
      {step === 10 && renderStep10()}
    </View>
  );
};

// ===================== APPLICATION HISTORY SCREEN (Frame 50) =====================
export const ApplicationHistoryScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['Tất cả', 'Đang xem xét', 'Phỏng vấn'];

  const applications = [
    { company: 'Fintech Solutions', position: 'Senior UI Designer', match: '85% tương thích', status: 'ĐANG XEM XÉT', statusColor: Colors.secondary, time: '3 ngày trước', logo: '🏦' },
    { company: 'Green Future Inc.', position: 'Creative Director', match: '60 LỰ CHỌN', status: 'ĐÃ LỰA CHỌN', statusColor: Colors.accent, time: '1 tuần trước', logo: '🌱' },
    { company: 'Vanguard Studio', position: 'Lead Architect', match: 'YÊU CẦNG', status: 'YÊU CẦU', statusColor: Colors.gray400, time: '2 tuần trước', logo: '🏗️' },
    { company: 'Nexus Consulting', position: 'Product Strategist', match: '85% tương thích', status: 'ĐANG XEM XÉT', statusColor: Colors.secondary, time: '3 tuần trước', logo: '🧭' },
  ];

  return (
    <View style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={s.headerTitle}>Career Vision</Text>
        <TouchableOpacity><Text style={{ fontSize: 18 }}>🔔</Text></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={s.historyTitle}>Lịch sử ứng tuyển</Text>
        <Text style={s.historyDesc}>Theo dõi hành trình sự nghiệp và các cơ hội tuyển chọ đạt bạn.</Text>

        {/* Chart card */}
        <View style={s.chartCard}>
          <Text style={s.chartLabel}>ĐỘ TƯƠNG THÍCH</Text>
          <Text style={s.chartPct}>87%</Text>
          {/* Simplified bar chart */}
          <View style={s.chartBars}>
            {[60, 75, 85, 55, 90, 70, 80].map((h, i) => (
              <View key={i} style={[s.chartBar, { height: h * 0.6, backgroundColor: i === 4 ? '#10B981' : i === 3 ? '#EF4444' : '#1A56DB' }]} />
            ))}
          </View>
          <Text style={s.chartNote}>Hồ sơ của bạn tương thích 87% với phần lớn các vị trí trong phạm vi tìm kiếm hiện tại và đang có xu hướng tăng.</Text>
        </View>

        {/* Filter tabs */}
        <View style={s.filterTabs}>
          {tabs.map((tab, i) => (
            <TouchableOpacity key={i} style={[s.filterTab, activeTab === i && s.filterTabActive]} onPress={() => setActiveTab(i)}>
              <Text style={[s.filterTabText, activeTab === i && s.filterTabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Application cards */}
        {applications.map((app, i) => (
          <View key={i} style={s.appCard}>
            <View style={s.appCardHeader}>
              <View style={s.appLogo}><Text style={{ fontSize: 20 }}>{app.logo}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={s.appPosition}>{app.position}</Text>
                <Text style={s.appCompany}>{app.company}</Text>
              </View>
              <View style={[s.appStatusBadge, { backgroundColor: app.statusColor + '20' }]}>
                <Text style={[s.appStatusText, { color: app.statusColor }]}>{app.status}</Text>
              </View>
            </View>
            <Text style={s.appMatch}>{app.match} • {app.time}</Text>
          </View>
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

// ===================== PROFILE DETAIL SCREEN (Frame 51) =====================
export const ProfileDetailScreen = ({ navigation }) => {
  const skills = ['Design Systems', 'Chuyên gia Figma', 'Nghiên cứu UX', 'Quản lý Sản phẩm'];
  const experience = [
    { title: 'Kiến trúc sư UI Cao cấp', period: '2018 — 2021', company: 'CloudStream Systems', desc: 'Phát triển các bản mẫu có độ trung thực cao và nhận diện thương hiệu cốt lõi cho startup fintech vòng Series B.' },
    { title: 'Nhà thiết kế UI Cấp cao', period: '2021 — Hiện tại', company: 'NovaTech Solutions', desc: 'Dẫn dắt quá trình chuyển đổi từ UI nguyên khối sang kiến trúc micro-frontend hiện đại dựa trên React.' },
  ];

  return (
    <View style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={s.headerTitle}>Hồ sơ cá nhân</Text>
        <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
          <Text style={{ fontSize: 16 }}>✏️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile header */}
        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <View style={s.profileAvatar}><Text style={{ fontSize: 36 }}>👨‍💼</Text></View>
          <Text style={s.profileName}>Le Thuy</Text>
          <Text style={s.profileRole}>Chiến lược gia UX & Kiến trúc sư sản phẩm</Text>
        </View>

        {/* Stats card */}
        <View style={s.statsCard}>
          <Text style={s.statsTitle}>Hành trình Phát triển</Text>
          <Text style={s.statsSubtitle}>Chỉ số hồ sơ của bạn nằm trong top 5%</Text>
          <View style={s.progressBg}><View style={[s.progressFill, { width: '75%' }]} /></View>
          <View style={s.statsRow}>
            <View style={s.statItem}><Text style={s.statNum}>12</Text><Text style={s.statLabel}>PHỎNG VẤN</Text></View>
            <View style={s.statItem}><Text style={s.statNum}>48</Text><Text style={s.statLabel}>PHÙ HỢP</Text></View>
            <View style={s.statItem}><Text style={s.statNum}>92%</Text><Text style={s.statLabel}>TỈ LỆ THÀNH{'\n'}CÔNG</Text></View>
          </View>
        </View>

        {/* Skills */}
        <View style={s.profileSection}>
          <View style={s.profileSectionHeader}>
            <Text style={s.profileSectionTitle}>Kỹ năng cốt lõi</Text>
            <Text style={{ fontSize: 16 }}>🎯</Text>
          </View>
          <View style={s.skillsWrap}>
            {skills.map((skill, i) => (
              <View key={i} style={s.skillChip}><Text style={s.skillChipText}>{skill}</Text></View>
            ))}
          </View>
        </View>

        {/* Experience */}
        <Text style={s.profileSectionTitle}>Kinh nghiệm</Text>
        {experience.map((exp, i) => (
          <View key={i} style={s.expCard}>
            <Text style={s.expTitle}>{exp.title}</Text>
            <View style={s.expPeriodBadge}><Text style={s.expPeriodText}>{exp.period}</Text></View>
            <Text style={s.expCompany}>{exp.company}</Text>
            <Text style={s.expDesc}>{exp.desc}</Text>
          </View>
        ))}

        {/* Bottom tabs */}
        <View style={{ height: 80 }} />
      </ScrollView>

    </View>
  );
};

// ===================== EDIT PROFILE SCREEN (Frame 52) =====================
export const EditProfileScreen = ({ navigation }) => {
  const [name, setName] = useState('Le Thuy');
  const [role, setRole] = useState('Chiến lược gia UX & Kiến trúc sư sản phẩm');
  const [email, setEmail] = useState('alex.sterling@visionary.io');
  const [phone, setPhone] = useState('+1 (555) 012-3456');
  const [location, setLocation] = useState('San Francisco, CA');
  const [about, setAbout] = useState('Kiến trúc sư sản phẩm đam mê với hơn 10 năm kinh nghiệm trong việc tạo ra những trải nghiệm kỹ thuật số lấy con người làm trung tâm. Tôi chuyên kết nối khoảng cách giữa các yêu cầu kinh doanh phức tạp và giao diện người dùng...');

  const activeSkills = ['Lập kế hoạch Chiến lược', 'Nghiên cứu Người dùng', 'Thiết kế UI/UX', 'Phương pháp Agile'];
  const suggestedSkills = [
    { name: 'Phân tích Dữ liệu', desc: 'Nhu cầu tuyển dụng cao' },
    { name: 'Lãnh đạo Đội ngũ', desc: 'Kỹ năng mềm ưu tiên' },
    { name: 'Lập trình Python', desc: 'Mở rộng chuyên môn kỹ thuật' },
    { name: 'Chiến lược SEO', desc: 'Kiến thức Marketing' },
  ];

  return (
    <View style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={s.headerTitle}>Chỉnh sửa hồ sơ</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={s.fieldLabel}>HỌ VÀ TÊN</Text>
        <TextInput style={s.input} value={name} onChangeText={setName} />

        <Text style={s.fieldLabel}>VỊ TRÍ / CHỨC DANH</Text>
        <TextInput style={s.input} value={role} onChangeText={setRole} />

        <Text style={s.fieldLabel}>EMAIL</Text>
        <TextInput style={s.input} value={email} onChangeText={setEmail} />

        <Text style={s.fieldLabel}>SỐ ĐIỆN THOẠI</Text>
        <TextInput style={s.input} value={phone} onChangeText={setPhone} />

        <Text style={s.fieldLabel}>ĐỊA ĐIỂM</Text>
        <View style={s.locationInput}>
          <Text style={{ fontSize: 14 }}>📍</Text>
          <TextInput style={[s.input, { flex: 1, marginBottom: 0 }]} value={location} onChangeText={setLocation} />
        </View>

        <Text style={[s.fieldLabel, { color: '#10B981' }]}>Giới thiệu bản thân</Text>
        <TextInput style={[s.input, s.textArea]} multiline value={about} onChangeText={setAbout} />

        {/* Active skills */}
        <Text style={s.sectionLabel}>Kỹ năng đã chọn</Text>
        <View style={s.skillsWrap}>
          {activeSkills.map((skill, i) => (
            <View key={i} style={[s.skillChip, i === 1 && { backgroundColor: '#1A56DB' }]}>
              <Text style={[s.skillChipText, i === 1 && { color: '#fff' }]}>{skill}</Text>
              <Text style={[s.skillChipX, i === 1 && { color: '#fff' }]}>✕</Text>
            </View>
          ))}
        </View>

        {/* AI suggested skills */}
        <Text style={[s.sectionLabel, { color: '#1A56DB' }]}>GỢI Ý KỸ NĂNG DÀNH CHO BẠN</Text>
        <Text style={{ fontSize: 12, color: '#6B7280', marginBottom: 12 }}>Dựa trên các ứng tuyển gần đây và vị trí hiện tại</Text>
        {suggestedSkills.map((skill, i) => (
          <View key={i} style={s.suggestCard}>
            <View style={s.suggestIcon}><Text style={{ fontSize: 16 }}>{['📊', '👥', '💻', '📈'][i]}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={s.suggestName}>{skill.name}</Text>
              <Text style={s.suggestDesc}>{skill.desc}</Text>
            </View>
          </View>
        ))}

        {/* Buttons */}
        <TouchableOpacity style={s.primaryBtn} onPress={() => navigation.goBack()}>
          <Text style={s.primaryBtnText}>✅ Lưu thay đổi</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.secondaryBtn} onPress={() => navigation.goBack()}>
          <Text style={s.secondaryBtnText}>Hủy bỏ</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

// ===================== STYLES =====================
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F6FF' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 54, paddingBottom: 14,
    backgroundColor: '#fff', borderBottomWidth: 0.5, borderBottomColor: '#E5E7EB',
  },
  backIcon: { fontSize: 22, color: '#111827' },
  headerTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  headerAvatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#10B981', alignItems: 'center', justifyContent: 'center' },
  scrollContent: { padding: 20, paddingBottom: 40 },

  // Step header
  stepHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  stepNumber: { fontSize: 24, fontWeight: '800', color: '#111827', marginBottom: 6 },
  stepDesc: { fontSize: 13, color: '#6B7280', lineHeight: 18, maxWidth: 260 },
  robotIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#0B3A82', alignItems: 'center', justifyContent: 'center' },

  // Position card
  positionCard: { backgroundColor: '#E8F4F0', borderRadius: 14, padding: 16, marginBottom: 14 },
  posLabel: { fontSize: 10, fontWeight: '700', color: '#6B7280', letterSpacing: 1, marginBottom: 6 },
  posTitle: { fontSize: 17, fontWeight: '700', color: '#111827', marginBottom: 4 },
  posCompany: { fontSize: 12, color: '#6B7280' },

  // Salary card
  salaryCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#D1FAE5', borderRadius: 14, padding: 16, marginBottom: 14 },
  salaryAmount: { fontSize: 18, fontWeight: '800', color: '#111827' },
  salaryLabel: { fontSize: 11, color: '#6B7280' },

  // Match
  matchCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 14, borderWidth: 0.5, borderColor: '#E5E7EB' },
  matchCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#EBF2FF', alignItems: 'center', justifyContent: 'center' },
  matchPct: { fontSize: 14, fontWeight: '800', color: '#1A56DB' },
  matchTitle: { fontSize: 14, fontWeight: '700', color: '#111827' },
  matchSub: { fontSize: 12, color: '#6B7280' },

  // Tags
  tagsRow: { flexDirection: 'row', gap: 8, marginBottom: 24, flexWrap: 'wrap' },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#fff', borderRadius: 50, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#E5E7EB' },
  tagIcon: { fontSize: 12 },
  tagText: { fontSize: 12, color: '#374151' },

  // Buttons
  primaryBtn: { backgroundColor: '#0B3A82', borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginBottom: 12 },
  primaryBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  secondaryBtn: { paddingVertical: 14, alignItems: 'center' },
  secondaryBtnText: { color: '#6B7280', fontSize: 14 },
  outlineBtn: { borderWidth: 1.5, borderColor: '#10B981', borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginBottom: 12 },
  outlineBtnText: { color: '#10B981', fontWeight: '700', fontSize: 14 },
  twoButtons: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  footerNote: { fontSize: 11, color: '#9CA3AF', textAlign: 'center', lineHeight: 16, marginTop: 4 },

  // Step titles
  stepTitle: { fontSize: 20, fontWeight: '800', color: '#111827', marginBottom: 6 },
  stepTitleLarge: { fontSize: 24, fontWeight: '800', color: '#111827', marginBottom: 8 },
  stepSubtitle: { fontSize: 13, color: '#6B7280', lineHeight: 20, marginBottom: 20 },
  stepProgress: { fontSize: 11, fontWeight: '700', color: '#1A56DB', letterSpacing: 1, marginBottom: 4 },

  // CV cards
  cvCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1.5, borderColor: '#E5E7EB' },
  cvCardActive: { borderColor: '#1A56DB', backgroundColor: '#EBF2FF' },
  cvIconWrap: { width: 40, height: 40, backgroundColor: '#F3F4F6', borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cvInfo: { flex: 1 },
  cvName: { fontSize: 13, fontWeight: '700', color: '#111827', marginBottom: 3 },
  cvDate: { fontSize: 11, color: '#9CA3AF' },
  radioOuter: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#D1D5DB', alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: '#1A56DB' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#1A56DB' },

  // Upload new
  uploadNewBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#D1D5DB', borderRadius: 14, padding: 18, marginBottom: 16 },
  uploadNewIcon: { fontSize: 20, color: '#9CA3AF' },
  uploadNewText: { fontSize: 13, color: '#6B7280' },

  // AI box
  aiBox: { backgroundColor: '#D1FAE5', borderRadius: 14, padding: 16, marginBottom: 20 },
  aiTitle: { fontSize: 14, fontWeight: '700', color: '#065F46', marginBottom: 6 },
  aiText: { fontSize: 12, color: '#374151', lineHeight: 18 },

  // Upload area
  uploadArea: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#D1D5DB', borderRadius: 16, padding: 28, alignItems: 'center', marginBottom: 20, backgroundColor: '#fff' },
  uploadIconCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#EBF2FF', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  uploadTitle: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 6, textAlign: 'center' },
  uploadDesc: { fontSize: 12, color: '#9CA3AF', textAlign: 'center', marginBottom: 16, lineHeight: 18 },
  browseBtn: { borderWidth: 1.5, borderColor: '#1A56DB', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 10 },
  browseBtnText: { color: '#1A56DB', fontWeight: '600', fontSize: 13 },

  // Privacy
  privacyRow: { flexDirection: 'row', gap: 12, marginBottom: 16, alignItems: 'flex-start' },
  privacyTitle: { fontSize: 13, fontWeight: '700', color: '#111827', marginBottom: 2 },
  privacyDesc: { fontSize: 12, color: '#6B7280', lineHeight: 18 },
  smartRow: { flexDirection: 'row', gap: 12, marginBottom: 20, alignItems: 'flex-start' },

  // Progress
  progressSection: { marginBottom: 24 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { fontSize: 10, fontWeight: '700', color: '#6B7280', letterSpacing: 1 },
  progressPct: { fontSize: 13, fontWeight: '700', color: '#1A56DB' },
  progressBg: { height: 6, backgroundColor: '#E5E7EB', borderRadius: 3, overflow: 'hidden', marginBottom: 6 },
  progressFill: { height: 6, backgroundColor: '#1A56DB', borderRadius: 3 },
  progressNote: { fontSize: 11, color: '#9CA3AF', lineHeight: 16 },

  // Form
  fieldLabel: { fontSize: 10, fontWeight: '700', color: '#6B7280', letterSpacing: 1, marginBottom: 6, marginTop: 14 },
  input: { backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: '#111827', marginBottom: 4 },
  textArea: { minHeight: 100, textAlignVertical: 'top' },
  sectionLabel: { fontSize: 16, fontWeight: '700', color: '#111827', marginTop: 20, marginBottom: 12 },
  sectionLabelSub: { fontSize: 12, color: '#1A56DB', fontWeight: '600' },

  // CV preview
  cvNavRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  cvNavLabel: { fontSize: 15, fontWeight: '700', color: '#111827' },
  cvNavDots: { flexDirection: 'row', gap: 6 },
  cvNavDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#D1D5DB' },
  cvNavDotActive: { backgroundColor: '#1A56DB' },
  archRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  archLabel: { fontSize: 15, fontWeight: '700', color: '#111827' },
  archBadge: { backgroundColor: '#EBF2FF', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  archBadgeText: { fontSize: 10, fontWeight: '700', color: '#1A56DB' },
  archSub: { fontSize: 11, color: '#9CA3AF', marginBottom: 16 },
  skillRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  skillItem: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#fff', borderRadius: 10, padding: 10, borderWidth: 0.5, borderColor: '#E5E7EB' },
  skillIcon: { fontSize: 14 },
  skillText: { fontSize: 11, color: '#374151' },
  versionItem: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: '#E5E7EB' },
  versionIcon: { fontSize: 18 },
  versionName: { fontSize: 13, fontWeight: '600', color: '#111827' },
  versionDate: { fontSize: 11, color: '#9CA3AF' },
  linkShareBox: { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginTop: 16, marginBottom: 20, borderWidth: 0.5, borderColor: '#E5E7EB' },
  linkShareTitle: { fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 4 },
  linkShareDesc: { fontSize: 12, color: '#6B7280', lineHeight: 18 },

  // History
  historyTitle: { fontSize: 22, fontWeight: '800', color: '#111827', marginBottom: 6 },
  historyDesc: { fontSize: 13, color: '#6B7280', lineHeight: 20, marginBottom: 20 },
  chartCard: { backgroundColor: '#0B3A82', borderRadius: 16, padding: 20, marginBottom: 20 },
  chartLabel: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.5)', letterSpacing: 1, marginBottom: 4 },
  chartPct: { fontSize: 32, fontWeight: '900', color: '#fff', marginBottom: 12 },
  chartBars: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, height: 50, marginBottom: 12 },
  chartBar: { flex: 1, borderRadius: 3 },
  chartNote: { fontSize: 11, color: 'rgba(255,255,255,0.6)', lineHeight: 16 },
  filterTabs: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  filterTab: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 50, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB' },
  filterTabActive: { backgroundColor: '#1A56DB', borderColor: '#1A56DB' },
  filterTabText: { fontSize: 12, color: '#6B7280', fontWeight: '600' },
  filterTabTextActive: { color: '#fff' },
  appCard: { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 0.5, borderColor: '#E5E7EB' },
  appCardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 },
  appLogo: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  appPosition: { fontSize: 14, fontWeight: '700', color: '#111827' },
  appCompany: { fontSize: 12, color: '#6B7280' },
  appStatusBadge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  appStatusText: { fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
  appMatch: { fontSize: 11, color: '#9CA3AF' },

  // Bottom tab bar
  bottomTabBar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 0.5, borderTopColor: '#E5E7EB', paddingTop: 8, paddingBottom: 20 },
  bottomTab: { flex: 1, alignItems: 'center', gap: 2 },
  bottomTabActive: {},
  bottomTabIcon: { fontSize: 18 },
  bottomTabLabel: { fontSize: 8, fontWeight: '700', color: '#9CA3AF', letterSpacing: 0.5 },
  bottomTabLabelActive: { color: '#1A56DB' },

  // Step 6: Cover letter
  coverBadge: { backgroundColor: '#FEE2E2', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 10 },
  coverBadgeText: { fontSize: 10, fontWeight: '700', color: '#DC2626', letterSpacing: 0.5 },
  letterBox: { backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 20 },
  letterHint: { fontSize: 12, color: '#9CA3AF', marginBottom: 8 },
  letterInput: { fontSize: 13, color: '#111827', lineHeight: 20, minHeight: 160, textAlignVertical: 'top' },
  letterCount: { fontSize: 11, color: '#9CA3AF', marginTop: 8 },
  tipCard: { flexDirection: 'row', gap: 12, backgroundColor: '#D1FAE5', borderRadius: 14, padding: 16, marginBottom: 16 },
  tipIcon: { fontSize: 20 },
  tipTitle: { fontSize: 13, fontWeight: '700', color: '#065F46', marginBottom: 4 },
  tipDesc: { fontSize: 12, color: '#374151', lineHeight: 18 },
  posCardSmall: { backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 0.5, borderColor: '#E5E7EB' },
  posCardLabel: { fontSize: 11, color: '#6B7280', marginBottom: 10 },
  posCardRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  posCardIcon: { width: 36, height: 36, borderRadius: 8, backgroundColor: '#EBF2FF', alignItems: 'center', justifyContent: 'center' },
  posCardTitle: { fontSize: 14, fontWeight: '700', color: '#111827' },
  posCardSub: { fontSize: 12, color: '#6B7280' },
  posCardStatus: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  posCardStatusDot: { fontSize: 8, color: '#10B981' },
  posCardStatusText: { fontSize: 12, color: '#10B981', fontWeight: '600' },

  // Step 7: Review
  reviewBadge: { backgroundColor: '#FEF3C7', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 14 },
  reviewBadgeText: { fontSize: 10, fontWeight: '700', color: '#D97706', letterSpacing: 0.5 },
  reviewJobCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 20, borderWidth: 0.5, borderColor: '#E5E7EB' },
  reviewJobIcon: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#EBF2FF', alignItems: 'center', justifyContent: 'center' },
  reviewJobTitle: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 2 },
  reviewJobCompany: { fontSize: 12, color: '#6B7280' },
  reviewJobLoc: { fontSize: 12, color: '#9CA3AF' },
  reviewSection: { fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 10 },
  reviewFileCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 20, borderWidth: 0.5, borderColor: '#E5E7EB' },
  reviewFileName: { fontSize: 13, fontWeight: '600', color: '#1A56DB' },
  reviewFileMeta: { fontSize: 11, color: '#9CA3AF' },
  reviewLetterPreview: { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 20, borderWidth: 0.5, borderColor: '#E5E7EB' },
  reviewLetterText: { fontSize: 12, color: '#374151', lineHeight: 20 },
  readyCard: { backgroundColor: '#10B981', borderRadius: 16, padding: 20, marginBottom: 16, width: '100%' },
  readyTitle: { fontSize: 16, fontWeight: '800', color: '#fff', marginBottom: 6 },
  readyDesc: { fontSize: 12, color: 'rgba(255,255,255,0.8)', lineHeight: 18, marginBottom: 12 },
  readyChecks: { marginBottom: 16 },
  readyCheck: { fontSize: 12, color: '#fff', marginBottom: 4 },
  greenBtn: { backgroundColor: '#fff', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  greenBtnText: { color: '#10B981', fontWeight: '700', fontSize: 14 },

  // Step 8: Success
  successCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center', marginBottom: 20, marginTop: 20 },
  successTitle: { fontSize: 22, fontWeight: '800', color: '#111827', textAlign: 'center', marginBottom: 12, lineHeight: 30 },
  successDesc: { fontSize: 13, color: '#6B7280', textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  successInfo: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: '#E5E7EB' },
  successInfoLabel: { fontSize: 10, fontWeight: '700', color: '#9CA3AF', letterSpacing: 0.5 },
  successInfoValue: { fontSize: 13, fontWeight: '700', color: '#111827' },
  successCompanyCard: { flexDirection: 'row', alignItems: 'center', gap: 12, width: '100%', backgroundColor: '#fff', borderRadius: 14, padding: 16, marginVertical: 16, borderWidth: 0.5, borderColor: '#E5E7EB' },
  successCompanyIcon: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  successCompanyName: { fontSize: 13, fontWeight: '700', color: '#111827' },
  successCompanyId: { fontSize: 11, color: '#9CA3AF' },
  successCompanyStatus: { fontSize: 10, color: '#10B981', fontWeight: '600' },

  // Step 9: Failure
  failCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#FEE2E2', alignItems: 'center', justifyContent: 'center', marginBottom: 20, marginTop: 20 },
  failTitle: { fontSize: 22, fontWeight: '800', color: '#111827', textAlign: 'center', marginBottom: 8 },
  failDesc: { fontSize: 13, color: '#6B7280', textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  errorCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, width: '100%', backgroundColor: '#FEE2E2', borderRadius: 12, padding: 14, marginBottom: 10 },
  errorCardTitle: { fontSize: 13, fontWeight: '700', color: '#991B1B', marginBottom: 2 },
  errorCardDesc: { fontSize: 12, color: '#7F1D1D', lineHeight: 18 },

  // Profile screen (Frame 51)
  profileAvatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#EBF2FF', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  profileName: { fontSize: 22, fontWeight: '800', color: '#111827', marginBottom: 4 },
  profileRole: { fontSize: 13, color: '#6B7280', textAlign: 'center' },
  statsCard: { backgroundColor: '#0B3A82', borderRadius: 16, padding: 20, marginBottom: 20 },
  statsTitle: { fontSize: 18, fontWeight: '800', color: '#fff', marginBottom: 4 },
  statsSubtitle: { fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 12 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 16 },
  statItem: { alignItems: 'center' },
  statNum: { fontSize: 22, fontWeight: '900', color: '#fff', marginBottom: 2 },
  statLabel: { fontSize: 9, fontWeight: '700', color: 'rgba(255,255,255,0.5)', letterSpacing: 0.5, textAlign: 'center' },
  profileSection: { marginBottom: 20 },
  profileSectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  profileSectionTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 12 },
  skillsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  skillChip: { backgroundColor: '#fff', borderRadius: 50, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: '#E5E7EB', flexDirection: 'row', alignItems: 'center', gap: 6 },
  skillChipText: { fontSize: 12, fontWeight: '600', color: '#374151' },
  skillChipX: { fontSize: 10, color: '#9CA3AF' },
  expCard: { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 12, borderWidth: 0.5, borderColor: '#E5E7EB' },
  expTitle: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 6 },
  expPeriodBadge: { backgroundColor: '#EBF2FF', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 8 },
  expPeriodText: { fontSize: 11, fontWeight: '600', color: '#1A56DB' },
  expCompany: { fontSize: 13, fontWeight: '600', color: '#10B981', marginBottom: 6 },
  expDesc: { fontSize: 12, color: '#6B7280', lineHeight: 18 },

  // Edit profile (Frame 52)
  locationInput: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  suggestCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 0.5, borderColor: '#E5E7EB' },
  suggestIcon: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#EBF2FF', alignItems: 'center', justifyContent: 'center' },
  suggestName: { fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 2 },
  suggestDesc: { fontSize: 12, color: '#6B7280' },
});
