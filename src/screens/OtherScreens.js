import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput
} from 'react-native';
import { Colors, BorderRadius } from '../theme/colors';
import { Badge, Avatar, SectionHeader, Card } from '../components/UIComponents';
import JobCard from '../components/JobCard';
import { jobs, notifications, messages, userProfile } from '../data/mockData';

// ===================== PROFILE SCREEN =====================
export const ProfileScreen = ({ navigation }) => {
  const user = userProfile;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.profileHero}>
        <TouchableOpacity style={styles.settingsBtn} onPress={() => navigation.navigate('Settings')}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>

        <View style={styles.avatarLarge}>
          <Text style={styles.avatarText}>AR</Text>
        </View>
        <Text style={styles.profileName}>{user.name}</Text>
        <Text style={styles.profileTitle}>{user.title}</Text>
        <Text style={styles.profileLocation}>📍 {user.location}</Text>

        <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('EditProfile')}>
          <Text style={styles.editBtnText}>Chỉnh sửa hồ sơ</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { num: '12', label: 'Đã ứng tuyển', icon: '📋' },
          { num: '48', label: 'Đã lưu', icon: '🔖' },
          { num: '92%', label: 'Phù hợp', icon: '⭐' },
        ].map((stat, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={styles.statIcon}>{stat.icon}</Text>
            <Text style={styles.statNum}>{stat.num}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Progress */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Hành trình Phát triển</Text>
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Sức mạnh hồ sơ</Text>
            <Text style={styles.progressValue}>Cao</Text>
          </View>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: '85%' }]} />
          </View>
          <Text style={styles.progressPct}>85% hoàn thiện</Text>
        </View>
      </View>

      {/* Experience */}
      <View style={styles.section}>
        <SectionHeader title="Kinh nghiệm" actionLabel="Xem tất cả" />
        {user.experience.map((exp, i) => (
          <View key={i} style={styles.expCard}>
            <View style={styles.expIconWrap}>
              <Text style={styles.expIcon}>💼</Text>
            </View>
            <View style={styles.expInfo}>
              <Text style={styles.expTitle}>{exp.title}</Text>
              <Text style={styles.expCompany}>{exp.company}</Text>
              <Text style={styles.expPeriod}>{exp.period}</Text>
              <Text style={styles.expDesc} numberOfLines={2}>{exp.description}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Skills */}
      <View style={[styles.section, { marginBottom: 100 }]}>
        <SectionHeader title="Kỹ năng nổi bật" actionLabel="Chỉnh sửa" />
        <View style={styles.skillsRow}>
          {user.skills.map((skill, i) => (
            <Badge key={i} label={skill} variant="primary" />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

// ===================== SAVED JOBS SCREEN =====================
export const SavedJobsScreen = ({ navigation }) => {
  const savedJobs = jobs.filter((_, i) => i % 2 === 0);
  const [hasJobs] = useState(savedJobs.length > 0);

  return (
    <View style={styles.container}>
      <View style={styles.pageHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.pageTitle}>Việc làm đã lưu</Text>
        <TouchableOpacity><Text style={styles.pageAction}>Lọc theo ngày</Text></TouchableOpacity>
      </View>

      {hasJobs ? (
        <ScrollView contentContainerStyle={{ padding: 16 }} showsVerticalScrollIndicator={false}>
          <Text style={styles.resultCount}>Đang hiển thị {savedJobs.length} công việc</Text>
          {savedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={{ ...job, isSaved: true }}
              onPress={() => navigation.navigate('JobDetail', { job })}
            />
          ))}
          <View style={{ height: 80 }} />
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🔖</Text>
          <Text style={styles.emptyTitle}>Bạn chưa lưu việc làm nào</Text>
          <Text style={styles.emptyDesc}>Hãy đánh dấu những cơ hội phù hợp để dễ dàng ứng tuyển sau này!</Text>
          <TouchableOpacity style={styles.exploreBtn} onPress={() => navigation.navigate('Search')}>
            <Text style={styles.exploreBtnText}>Khám phá việc làm ngay →</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

// ApplyScreen has been moved to ApplyFlowScreens.js

// ===================== NOTIFICATIONS SCREEN =====================
export const NotificationsScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['Tất cả', 'Tuyển dụng', 'Hệ thống'];
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <View style={styles.container}>
      <View style={styles.pageHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.pageTitle}>Thông báo</Text>
        </View>
        <TouchableOpacity><Text style={styles.pageAction}>⚙️</Text></TouchableOpacity>
      </View>

      <View style={styles.notifTabs}>
        {tabs.map((tab, i) => (
          <TouchableOpacity key={i} style={[styles.notifTab, activeTab === i && styles.notifTabActive]} onPress={() => setActiveTab(i)}>
            <Text style={[styles.notifTabText, activeTab === i && styles.notifTabTextActive]}>{tab}</Text>
            {i === 0 && unreadCount > 0 && (
              <View style={styles.unreadBadge}><Text style={styles.unreadBadgeText}>{unreadCount}</Text></View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }} showsVerticalScrollIndicator={false}>
        {notifications.map((notif) => (
          <View key={notif.id} style={[styles.notifCard, !notif.isRead && styles.notifCardUnread]}>
            <View style={styles.notifIconWrap}>
              <Text style={styles.notifIcon}>{notif.icon}</Text>
            </View>
            <View style={styles.notifContent}>
              <Text style={styles.notifTitle}>{notif.title}</Text>
              <Text style={styles.notifCompany}>{notif.company}</Text>
              <Text style={styles.notifTime}>{notif.time}</Text>
            </View>
            {!notif.isRead && <View style={styles.unreadDot} />}
          </View>
        ))}
        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
};

// ===================== MESSAGES SCREEN =====================
export const MessagesScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Chat</Text>
        <TouchableOpacity><Text style={styles.pageAction}>📝</Text></TouchableOpacity>
      </View>

      <View style={styles.msgSearch}>
        <Text style={styles.msgSearchIcon}>🔍</Text>
        <TextInput
          style={styles.msgSearchInput}
          placeholder="Tìm kiếm tin nhắn, nhà tuyển dụng..."
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {messages.map((msg) => (
          <TouchableOpacity key={msg.id} style={styles.msgCard} onPress={() => navigation.navigate('ChatDetail', { contact: msg })}>
            <View style={styles.msgAvatar}>
              <Text style={styles.msgAvatarText}>{msg.avatar}</Text>
              <View style={styles.onlineIndicator} />
            </View>
            <View style={styles.msgContent}>
              <View style={styles.msgHeader}>
                <Text style={styles.msgName}>{msg.name}</Text>
                <Text style={styles.msgTime}>{msg.time}</Text>
              </View>
              <Text style={styles.msgRole}>{msg.role}</Text>
              <Text style={styles.msgPreview} numberOfLines={1}>{msg.preview}</Text>
            </View>
            {msg.unread > 0 && (
              <View style={styles.msgUnread}>
                <Text style={styles.msgUnreadText}>{msg.unread}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* Quick actions */}
        <View style={styles.quickActions}>
          <Text style={styles.quickActionsTitle}>Tìm kiếm cơ hội mới?</Text>
          <Text style={styles.quickActionsDesc}>Có 15 nhà tuyển dụng đang tìm kỹ năng của bạn.</Text>
          <TouchableOpacity style={styles.quickActionsBtn}>
            <Text style={styles.quickActionsBtnText}>Xem gợi ý →</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

// ===================== CHAT DETAIL SCREEN =====================
export const ChatDetailScreen = ({ navigation, route }) => {
  const contact = route?.params?.contact || messages[0];
  const [text, setText] = useState('');

  const mockMessages = [
    { id: '1', from: 'them', text: 'Chào bạn, mình đã xem hồ sơ UI Designer của bạn. Dự án Ai trong portfolio của bạn trên Behance, RBI làm mình ấn tượng! Bạn có thể gửi thêm thông tin gì cho bộ phận chuyển hàng của chúng tôi không?', time: '10:24' },
    { id: '2', from: 'me', text: 'Dạ chào anh Nam, cảm ơn anh đã quan tâm đến profile của em. Em gần anh CV cap nhất nhất dưới đây và em có muốn biết gì thêm, mình hãy chia sẻ cho anh nhé.', time: '10:31' },
    { id: '3', from: 'them', text: 'Cảm ơn em đã gửi. Bên anh đang tìm kiếm người có kỹ năng làm việc giữa Design và Engineering. Hẹn em một buổi phỏng vấn nhé?', time: '10:45' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.chatHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.chatHeaderInfo}>
          <Text style={styles.chatName}>{contact.name}</Text>
          <Text style={styles.chatStatus}>Đang hoạt động</Text>
        </View>
        <TouchableOpacity><Text style={styles.chatMore}>⋮</Text></TouchableOpacity>
      </View>

      <ScrollView style={styles.chatMessages} contentContainerStyle={{ padding: 16 }}>
        {mockMessages.map((msg) => (
          <View key={msg.id} style={[styles.bubble, msg.from === 'me' ? styles.bubbleMe : styles.bubbleThem]}>
            <Text style={[styles.bubbleText, msg.from === 'me' && { color: Colors.white }]}>
              {msg.text}
            </Text>
            <Text style={[styles.bubbleTime, msg.from === 'me' && { color: 'rgba(255,255,255,0.7)' }]}>
              {msg.time}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.chatInput}>
        <TextInput
          style={styles.chatTextInput}
          placeholder="Viết tin nhắn..."
          placeholderTextColor="#9CA3AF"
          value={text}
          onChangeText={setText}
          multiline
        />
        <TouchableOpacity style={[styles.sendBtn, !text.trim() && { opacity: 0.4 }]} disabled={!text.trim()}>
          <Text style={styles.sendIcon}>▶</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  pageHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 54, paddingBottom: 14,
    backgroundColor: Colors.white, borderBottomWidth: 0.5, borderBottomColor: Colors.border,
  },
  backIcon: { fontSize: 22, color: Colors.black },
  pageTitle: { fontSize: 17, fontWeight: '800', color: Colors.black },
  pageAction: { fontSize: 13, color: Colors.primary, fontWeight: '600' },

  // Profile
  profileHero: { backgroundColor: Colors.white, alignItems: 'center', paddingBottom: 28, paddingTop: 56, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  settingsBtn: { position: 'absolute', top: 56, right: 20 },
  settingsIcon: { fontSize: 22 },
  avatarLarge: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 28, fontWeight: '800', color: Colors.white },
  profileName: { fontSize: 20, fontWeight: '800', color: Colors.black, marginBottom: 4 },
  profileTitle: { fontSize: 13, color: Colors.gray600, textAlign: 'center', paddingHorizontal: 32, marginBottom: 6 },
  profileLocation: { fontSize: 12, color: Colors.gray400, marginBottom: 16 },
  editBtn: { borderWidth: 1.5, borderColor: Colors.primary, borderRadius: 50, paddingHorizontal: 24, paddingVertical: 10 },
  editBtnText: { color: Colors.primary, fontWeight: '700', fontSize: 13 },
  statsRow: { flexDirection: 'row', backgroundColor: Colors.white, marginTop: 1, marginBottom: 16 },
  statCard: { flex: 1, alignItems: 'center', padding: 16, borderRightWidth: 0.5, borderRightColor: Colors.border },
  statIcon: { fontSize: 18, marginBottom: 4 },
  statNum: { fontSize: 18, fontWeight: '800', color: Colors.black },
  statLabel: { fontSize: 10, color: Colors.gray500, marginTop: 2, textAlign: 'center' },
  section: { paddingHorizontal: 20, marginBottom: 4 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: Colors.black, marginBottom: 12, marginTop: 4 },
  progressCard: { backgroundColor: Colors.white, borderRadius: 14, padding: 16, borderWidth: 0.5, borderColor: Colors.border },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { fontSize: 13, fontWeight: '600', color: Colors.gray700 },
  progressValue: { fontSize: 13, fontWeight: '700', color: Colors.secondary },
  progressBg: { height: 6, backgroundColor: Colors.gray100, borderRadius: 3, overflow: 'hidden', marginBottom: 4 },
  progressFill: { height: 6, backgroundColor: Colors.secondary, borderRadius: 3 },
  progressPct: { fontSize: 11, color: Colors.gray400 },
  expCard: { flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 0.5, borderColor: Colors.border },
  expIconWrap: { width: 40, height: 40, backgroundColor: Colors.primaryLight, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  expIcon: { fontSize: 18 },
  expInfo: { flex: 1 },
  expTitle: { fontSize: 14, fontWeight: '700', color: Colors.black, marginBottom: 2 },
  expCompany: { fontSize: 12, color: Colors.primary, fontWeight: '600', marginBottom: 2 },
  expPeriod: { fontSize: 11, color: Colors.gray400, marginBottom: 4 },
  expDesc: { fontSize: 12, color: Colors.gray600, lineHeight: 18 },
  skillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },

  // Saved Jobs
  resultCount: { fontSize: 13, color: Colors.gray500, marginBottom: 12 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  emptyIcon: { fontSize: 64, marginBottom: 20 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: Colors.black, marginBottom: 8, textAlign: 'center' },
  emptyDesc: { fontSize: 13, color: Colors.gray500, textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  exploreBtn: { backgroundColor: Colors.primary, borderRadius: 50, paddingHorizontal: 28, paddingVertical: 14 },
  exploreBtnText: { color: Colors.white, fontWeight: '700', fontSize: 14 },

  // Apply
  applyContent: { padding: 24 },
  applyJobTitle: { fontSize: 20, fontWeight: '800', color: Colors.black, marginBottom: 6 },
  applyCompany: { fontSize: 14, color: Colors.gray600, marginBottom: 14 },
  applyTags: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  applyNote: { fontSize: 13, color: Colors.gray600, lineHeight: 20, marginBottom: 20 },
  applyInfoBox: { backgroundColor: Colors.primaryLight, borderRadius: 14, padding: 16, marginBottom: 24 },
  applyInfoTitle: { fontSize: 14, fontWeight: '700', color: Colors.primary, marginBottom: 6 },
  applyInfoText: { fontSize: 12, color: Colors.gray700, lineHeight: 18 },
  continueBtn: { backgroundColor: Colors.primary, borderRadius: 50, paddingVertical: 15, alignItems: 'center', marginBottom: 12 },
  continueBtnText: { color: Colors.white, fontWeight: '700', fontSize: 15 },
  skipBtn: { alignItems: 'center', paddingVertical: 10 },
  skipBtnText: { color: Colors.gray500, fontSize: 13 },
  cvStepTitle: { fontSize: 18, fontWeight: '800', color: Colors.black, marginBottom: 6 },
  cvStepDesc: { fontSize: 13, color: Colors.gray500, marginBottom: 20 },
  cvCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.white, borderRadius: 14, padding: 16, marginBottom: 12,
    borderWidth: 1.5, borderColor: Colors.border,
  },
  cvCardActive: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  cvIcon: { fontSize: 28, marginRight: 12 },
  cvInfo: { flex: 1 },
  cvName: { fontSize: 13, fontWeight: '700', color: Colors.black, marginBottom: 3 },
  cvDate: { fontSize: 11, color: Colors.gray400 },
  cvCheck: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  cvCheckActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  cvCheckIcon: { color: Colors.white, fontSize: 12, fontWeight: '700' },
  uploadBtn: {
    borderWidth: 1.5, borderColor: Colors.border, borderStyle: 'dashed',
    borderRadius: 14, padding: 20, alignItems: 'center', marginBottom: 20,
  },
  uploadBtnText: { color: Colors.gray500, fontSize: 13 },
  successIcon: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.successLight, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 20, marginTop: 20 },
  successIconText: { fontSize: 48 },
  successTitle: { fontSize: 22, fontWeight: '800', color: Colors.black, textAlign: 'center', marginBottom: 12 },
  successDesc: { fontSize: 13, color: Colors.gray600, textAlign: 'center', lineHeight: 20, marginBottom: 28 },

  // Notifications
  notifTabs: { flexDirection: 'row', backgroundColor: Colors.white, paddingHorizontal: 20, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  notifTab: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, paddingVertical: 12, borderBottomWidth: 2, borderBottomColor: 'transparent', marginRight: 8 },
  notifTabActive: { borderBottomColor: Colors.primary },
  notifTabText: { fontSize: 13, color: Colors.gray400 },
  notifTabTextActive: { color: Colors.primary, fontWeight: '700' },
  unreadBadge: { backgroundColor: Colors.danger, borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2 },
  unreadBadgeText: { color: Colors.white, fontSize: 10, fontWeight: '700' },
  notifCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.white, borderRadius: 14, padding: 14, marginBottom: 10,
    borderWidth: 0.5, borderColor: Colors.border,
  },
  notifCardUnread: { borderColor: Colors.primary, backgroundColor: '#F0F5FF' },
  notifIconWrap: { width: 44, height: 44, backgroundColor: Colors.primaryLight, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  notifIcon: { fontSize: 20 },
  notifContent: { flex: 1 },
  notifTitle: { fontSize: 13, fontWeight: '600', color: Colors.black, marginBottom: 2 },
  notifCompany: { fontSize: 12, color: Colors.gray500, marginBottom: 3 },
  notifTime: { fontSize: 11, color: Colors.gray400 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary },

  // Messages
  msgSearch: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.gray50, margin: 16, borderRadius: 50,
    paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: Colors.border,
  },
  msgSearchIcon: { fontSize: 14, marginRight: 8 },
  msgSearchInput: { flex: 1, fontSize: 13, color: Colors.black },
  msgCard: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 0.5, borderBottomColor: Colors.border,
    backgroundColor: Colors.white,
  },
  msgAvatar: { position: 'relative', marginRight: 12 },
  msgAvatarText: { fontSize: 32 },
  onlineIndicator: { position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.success, borderWidth: 2, borderColor: Colors.white },
  msgContent: { flex: 1 },
  msgHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  msgName: { fontSize: 14, fontWeight: '700', color: Colors.black },
  msgTime: { fontSize: 11, color: Colors.gray400 },
  msgRole: { fontSize: 11, color: Colors.primary, fontWeight: '500', marginBottom: 2 },
  msgPreview: { fontSize: 12, color: Colors.gray500 },
  msgUnread: { width: 20, height: 20, borderRadius: 10, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  msgUnreadText: { color: Colors.white, fontSize: 10, fontWeight: '700' },
  quickActions: { margin: 16, backgroundColor: Colors.primaryDark, borderRadius: 16, padding: 20 },
  quickActionsTitle: { fontSize: 15, fontWeight: '700', color: Colors.white, marginBottom: 4 },
  quickActionsDesc: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 14 },
  quickActionsBtn: { backgroundColor: Colors.secondary, borderRadius: 50, paddingVertical: 10, paddingHorizontal: 20, alignSelf: 'flex-start' },
  quickActionsBtnText: { color: Colors.white, fontWeight: '700', fontSize: 13 },

  // Chat Detail
  chatHeader: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, paddingTop: 54, paddingBottom: 14, paddingHorizontal: 20, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  chatHeaderInfo: { flex: 1, marginLeft: 12 },
  chatName: { fontSize: 15, fontWeight: '700', color: Colors.black },
  chatStatus: { fontSize: 12, color: Colors.success },
  chatMore: { fontSize: 22, color: Colors.gray600 },
  chatMessages: { flex: 1, backgroundColor: Colors.background },
  bubble: { maxWidth: '80%', borderRadius: 18, padding: 12, marginBottom: 12 },
  bubbleMe: { alignSelf: 'flex-end', backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
  bubbleThem: { alignSelf: 'flex-start', backgroundColor: Colors.white, borderBottomLeftRadius: 4, borderWidth: 0.5, borderColor: Colors.border },
  bubbleText: { fontSize: 13, color: Colors.black, lineHeight: 20 },
  bubbleTime: { fontSize: 10, color: Colors.gray400, marginTop: 4, alignSelf: 'flex-end' },
  chatInput: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: Colors.white, paddingHorizontal: 16, paddingVertical: 10,
    paddingBottom: 30, borderTopWidth: 0.5, borderTopColor: Colors.border,
  },
  chatTextInput: { flex: 1, backgroundColor: Colors.gray50, borderRadius: 50, paddingHorizontal: 16, paddingVertical: 10, fontSize: 13, maxHeight: 80 },
  sendBtn: { width: 40, height: 40, backgroundColor: Colors.primary, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  sendIcon: { color: Colors.white, fontSize: 14 },
});
