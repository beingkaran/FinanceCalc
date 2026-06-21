import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  KeyboardAvoidingView, Platform, Animated, StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import InputField from '../components/InputField';
import ResultCard from '../components/ResultCard';
import { calcSIP, formatCurrency } from '../utils/calculations';
import { useAd } from '../context/AdContext';
import { COLORS, SPACING, RADIUS } from '../utils/theme';

export default function SIPScreen() {
  const [monthly, setMonthly]   = useState('');
  const [rate, setRate]         = useState('');
  const [years, setYears]       = useState('');
  const [results, setResults]   = useState(null);
  const resultAnim = useRef(new Animated.Value(0)).current;
  const triggerAd = useAd();

  const handleCalculate = () => {
    const m = parseFloat(monthly);
    const r = parseFloat(rate);
    const y = parseFloat(years);
    if (!m || !r || !y || m <= 0 || r <= 0 || y <= 0) return;

    const res = calcSIP(m, r, y);

    resultAnim.setValue(0);
    setResults(res);
    Animated.spring(resultAnim, {
      toValue: 1, tension: 60, friction: 9, useNativeDriver: true,
    }).start();

    triggerAd();
  };

  const isReady = monthly && rate && years;

  // Wealth gain percentage for display
  const gainPct = results
    ? ((results.wealthGain / results.totalInvested) * 100).toFixed(1)
    : null;

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={80}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Header ────────────────────────────────────────── */}
        <LinearGradient colors={['#1B3050', '#0A1628']} style={styles.header}>
          <View style={styles.appBrand}>
            <Ionicons name="calculator" size={14} color={COLORS.accent} />
            <Text style={styles.appName}>FinCalc Pro</Text>
          </View>
          <View style={[styles.screenIconWrap, { backgroundColor: COLORS.positiveGlow, borderColor: 'rgba(0,200,150,0.3)' }]}>
            <Ionicons name="trending-up" size={30} color={COLORS.positive} />
          </View>
          <Text style={styles.screenTitle}>SIP Calculator</Text>
          <Text style={styles.screenSubtitle}>Systematic Investment Plan</Text>
        </LinearGradient>

        {/* ── Inputs ────────────────────────────────────────── */}
        <View style={styles.card}>
          <InputField
            label="Monthly Investment"
            value={monthly}
            onChangeText={setMonthly}
            placeholder="e.g. 5,000"
            prefix="₹"
          />
          <InputField
            label="Expected Annual Return"
            value={rate}
            onChangeText={setRate}
            placeholder="e.g. 12"
            suffix="%"
          />
          <InputField
            label="Time Period"
            value={years}
            onChangeText={setYears}
            placeholder="e.g. 10"
            suffix="Yrs"
          />
        </View>

        {/* ── Calculate Button ──────────────────────────────── */}
        <TouchableOpacity onPress={handleCalculate} activeOpacity={0.85} disabled={!isReady}>
          <LinearGradient
            colors={isReady ? ['#00C896', '#008F6B'] : COLORS.gradientButtonDisabled}
            style={styles.btn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="trending-up" size={20} color={isReady ? '#021A12' : COLORS.textMuted} />
            <Text style={[styles.btnText, !isReady && styles.btnTextDisabled, isReady && { color: '#021A12' }]}>
              Calculate Returns
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* ── Results ───────────────────────────────────────── */}
        {results && (
          <Animated.View
            style={[
              styles.results,
              {
                opacity: resultAnim,
                transform: [{
                  translateY: resultAnim.interpolate({
                    inputRange: [0, 1], outputRange: [24, 0],
                  }),
                }],
              },
            ]}
          >
            <Text style={styles.resultsHeading}>YOUR RESULTS</Text>
            <ResultCard
              label="Total Expected Value"
              value={formatCurrency(results.totalValue)}
              icon="diamond"
              highlight
            />
            <ResultCard
              label={`Estimated Wealth Gain${gainPct ? `  (+${gainPct}%)` : ''}`}
              value={formatCurrency(results.wealthGain)}
              icon="trending-up"
              valueColor={COLORS.positive}
            />
            <ResultCard
              label="Total Amount Invested"
              value={formatCurrency(results.totalInvested)}
              icon="wallet"
              valueColor={COLORS.textSecondary}
            />
          </Animated.View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingBottom: 32 },

  header: {
    paddingTop: 52,
    paddingBottom: 32,
    alignItems: 'center',
  },
  appBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  appName: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.accent,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  screenIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  screenSubtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 4,
    letterSpacing: 0.4,
  },

  card: {
    margin: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: SPACING.md,
    borderRadius: RADIUS.xl,
    paddingVertical: 17,
  },
  btnText: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0A1628',
    letterSpacing: 0.4,
  },
  btnTextDisabled: { color: COLORS.textMuted },

  results: { margin: SPACING.md, marginTop: SPACING.lg },
  resultsHeading: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 1.5,
    marginBottom: SPACING.sm,
    paddingLeft: 2,
  },
});
