import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../utils/theme';

export default function ResultCard({ label, value, icon, highlight, valueColor }) {
  const resolvedValueColor = highlight
    ? COLORS.accent
    : valueColor ?? COLORS.text;

  return (
    <View style={[styles.card, highlight && styles.cardHighlight]}>
      <View style={styles.left}>
        {icon ? (
          <View style={[styles.iconBox, highlight && styles.iconBoxHighlight]}>
            <Ionicons
              name={icon}
              size={16}
              color={highlight ? COLORS.accent : COLORS.textMuted}
            />
          </View>
        ) : null}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={[styles.value, { color: resolvedValueColor }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    paddingVertical: 14,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardHighlight: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accentGlow,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  iconBox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: COLORS.cardDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxHighlight: {
    backgroundColor: 'rgba(240, 180, 41, 0.15)',
  },
  label: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
    flexShrink: 1,
  },
  value: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
    textAlign: 'right',
  },
});
