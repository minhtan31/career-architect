import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../theme/colors';
import { Badge } from './UIComponents';

const JobCard = ({ job, onPress, onSave, compact = false }) => {
  const [saved, setSaved] = useState(job.isSaved);

  const handleSave = (e) => {
    setSaved(!saved);
    onSave && onSave(job.id, !saved);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>{job.logo}</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.company} numberOfLines={1}>{job.company}</Text>
          <Text style={styles.location}>{job.location}</Text>
        </View>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={[styles.saveIcon, saved && styles.saveIconActive]}>
            {saved ? '🔖' : '🏷️'}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title} numberOfLines={2}>{job.title}</Text>

      <View style={styles.tagRow}>
        {job.type && <Badge label={job.type} variant="primary" size="sm" />}
        {job.isNew && <Badge label="Mới" variant="success" size="sm" />}
        {job.isRemote && <Badge label="Remote" variant="gray" size="sm" />}
      </View>

      {!compact && (
        <View style={styles.footer}>
          <View style={styles.salaryContainer}>
            <Text style={styles.salary}>{job.salary}</Text>
          </View>
          <View style={styles.matchContainer}>
            <View style={styles.matchBar}>
              <View style={[styles.matchFill, { width: `${job.matchScore}%` }]} />
            </View>
            <Text style={styles.matchText}>{job.matchScore}%</Text>
          </View>
        </View>
      )}

      {compact && (
        <View style={styles.compactFooter}>
          <Text style={styles.salary}>{job.salary}</Text>
          <Text style={styles.postedTime}>{job.postedDays} ngày trước</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 0.5,
    borderColor: Colors.border,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  logoContainer: {
    width: 44,
    height: 44,
    backgroundColor: Colors.primaryLight,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  logo: { fontSize: 22 },
  headerInfo: { flex: 1 },
  company: { fontSize: 13, fontWeight: '600', color: Colors.gray700 },
  location: { fontSize: 11, color: Colors.gray400, marginTop: 1 },
  saveBtn: { padding: 4 },
  saveIcon: { fontSize: 18, opacity: 0.4 },
  saveIconActive: { opacity: 1 },
  title: { fontSize: 15, fontWeight: '700', color: Colors.black, marginBottom: 10, lineHeight: 21 },
  tagRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: 12 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  salaryContainer: {},
  salary: { fontSize: 14, fontWeight: '700', color: Colors.primary },
  matchContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  matchBar: { width: 60, height: 4, backgroundColor: Colors.gray100, borderRadius: 2, overflow: 'hidden' },
  matchFill: { height: 4, backgroundColor: Colors.secondary, borderRadius: 2 },
  matchText: { fontSize: 11, fontWeight: '700', color: Colors.secondary },
  compactFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  postedTime: { fontSize: 11, color: Colors.gray400 },
});

export default JobCard;
