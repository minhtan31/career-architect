import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../theme/colors';

export const Badge = ({ label, variant = 'primary', size = 'md' }) => {
  const bgColor = {
    primary: Colors.primaryLight,
    success: Colors.successLight,
    warning: Colors.warningLight,
    danger: Colors.dangerLight,
    gray: Colors.gray100,
    dark: Colors.primary,
  }[variant] || Colors.primaryLight;

  const textColor = {
    primary: Colors.primary,
    success: Colors.success,
    warning: Colors.warning,
    danger: Colors.danger,
    gray: Colors.gray600,
    dark: Colors.white,
  }[variant] || Colors.primary;

  return (
    <View style={[styles.badge, { backgroundColor: bgColor }, size === 'sm' && styles.badgeSm]}>
      <Text style={[styles.badgeText, { color: textColor }, size === 'sm' && styles.badgeTextSm]}>
        {label}
      </Text>
    </View>
  );
};

export const Card = ({ children, style, onPress }) => {
  const Wrapper = onPress ? TouchableOpacity : View;
  return (
    <Wrapper style={[styles.card, style]} onPress={onPress} activeOpacity={0.9}>
      {children}
    </Wrapper>
  );
};

export const Button = ({ title, onPress, variant = 'primary', size = 'md', style, disabled }) => {
  const bgColor = variant === 'primary' ? Colors.primary : variant === 'outline' ? 'transparent' : Colors.gray100;
  const textColor = variant === 'primary' ? Colors.white : variant === 'outline' ? Colors.primary : Colors.gray700;
  const borderColor = variant === 'outline' ? Colors.primary : 'transparent';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: bgColor, borderColor, borderWidth: variant === 'outline' ? 1.5 : 0 },
        size === 'sm' && styles.buttonSm,
        size === 'lg' && styles.buttonLg,
        disabled && { opacity: 0.5 },
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, { color: textColor }, size === 'sm' && styles.buttonTextSm]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export const Avatar = ({ name, size = 40, color = Colors.primary }) => {
  const initials = name
    ? name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';
  return (
    <View style={[styles.avatar, { width: size, height: size, backgroundColor: color + '20', borderRadius: size / 2 }]}>
      <Text style={[styles.avatarText, { color, fontSize: size * 0.36 }]}>{initials}</Text>
    </View>
  );
};

export const SectionHeader = ({ title, actionLabel, onAction }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {actionLabel && (
      <TouchableOpacity onPress={onAction}>
        <Text style={styles.sectionAction}>{actionLabel}</Text>
      </TouchableOpacity>
    )}
  </View>
);

export const MatchBar = ({ score, style }) => (
  <View style={[styles.matchBarContainer, style]}>
    <View style={styles.matchBarBg}>
      <View style={[styles.matchBarFill, { width: `${score}%` }]} />
    </View>
    <Text style={styles.matchScore}>{score}% phù hợp</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  badgeSm: { paddingHorizontal: 8, paddingVertical: 2 },
  badgeText: { fontSize: 12, fontWeight: '600' },
  badgeTextSm: { fontSize: 10 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 12,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 13,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSm: { paddingHorizontal: 14, paddingVertical: 8 },
  buttonLg: { paddingHorizontal: 28, paddingVertical: 16 },
  buttonText: { fontSize: 14, fontWeight: '700' },
  buttonTextSm: { fontSize: 12 },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontWeight: '700' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.black },
  sectionAction: { fontSize: 13, color: Colors.primary, fontWeight: '600' },
  matchBarContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  matchBarBg: { flex: 1, height: 6, backgroundColor: Colors.gray100, borderRadius: 3, overflow: 'hidden' },
  matchBarFill: { height: 6, backgroundColor: Colors.secondary, borderRadius: 3 },
  matchScore: { fontSize: 12, fontWeight: '600', color: Colors.secondary, minWidth: 80 },
});
