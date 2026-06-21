import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  KeyboardAvoidingView, Platform, Animated, StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import InputField from '../components/InputField';
import ResultCard from '../components/ResultCard';
import SegmentedControl from '../components/SegmentedControl';
import { calcCompoundInterest, formatCurrency } from '../utils/calculations';
import { useAd } from '../context/AdContext';
import { COLORS, SPACING, RADIUS } from '../utils/theme';

const FREQ_OPTIONS = [
  { label: 'Yearly', value: 1 },
  { label: 'Quarterly', value: 4 },
  { label: 'Monthly', value: 12 },
];

export default function CompoundScreen() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate]           = useState('');
  const [years, setYears]         = useState('');
  const [freq, setFreq]           = useState(12);
  const [results, setResults]     = useState(null);
  const resultAnim = useRef(new Animated.Value(0)).current;
  const triggerAd = useAd();

  const handleCalculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const y = parseFloat(years);
    if (!p || !r || !y || p <= 0 || r <= 0 || y <= 0) return;

    const res = calcCompoundInterest(p, r, freq, y);

    resultAnim.setValue(0);
    setResults(res);
    Animated.spring(resultAnim, {
      toValue: 1, tension: 60, friction: 9, useNativeDriver: true,
    }).start();

    triggerAd();
  };

  const isReady = principal && rate && years;

  const roiPct = results
    ? ((results.interestEarned / parseFloat(principal)) * 100).toFixed(1)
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
        <LinearGradient colors={['#1D2B50', '#0A1628']} style={styles.header}>
          <View style={styles.appBrand}>
            <Ionicons name="calculator" size={14} color={COLORS.accent} />
            <Text style={styles.appName}>FinCalc Pro</Text>
          </View>
          <View style={[styles.screenIconWrap, { backgroundColor: 'rgba(130,80,255,0.12)', borderColor: 'rgba(130,80,255,0.3)' }]}>
            <Ionicons name="analytics" size={30} color="#8250FF" />
          </View>
          <Text style={styles.screenTitle}>Compound Interest</Text>
          <Text style={styles.screenSubtitle}>ROI & Future Value Calculator</Text>
        </LinearGradient>

        {/* ── Inputs ────────────────────────────────────────── */}
        <View style={styles.card}>
          <InputField
            label="Initial Principal"
            value={principal}
            onChangeText={setPrincipal}
            placeholder="e.g. 1,00,000"
            prefix="₹"
          />
          <InputField
            label="Annual Interest Rate"
            value={rate}
            onChangeText={setRate}
            placeholder="e.g. 10"
            suffix="%"
          />
          <InputField
            label="Time Period"
            value={years}
            onChangeText={setYears}
            placeholder="e.g. 5"
            suffix="Yrs"
          />
          <View>
            <Text style={styles.freqLabel}>Compounding Frequency</Text>
            <SegmentedControl
              options={FREQ_OPTIONS}
              selected={freq}
              onSelect={setFreq}
            />
          </View>
        </View>

        {/* ── Calculate Button ──────────────────────────────── */}
        <TouchableOpacity onPress={handleCalculate} activeOpacity={0.85} disabled={!isReady}>
          <LinearGradient
            colors={isReady ? ['#8250FF', '#5B2ED4'] : COLORS.gradientButtonDisabled}
            style={styles.btn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="analytics" size={20} color={isReady ? '#FFFFFF' : COLORS.textMuted} />
            <Text style={[styles.btnText, !isReady && styles.btnTextDisabled, isReady && { color: '#FFFFFF' }]}>
              Calculate ROI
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
              label="Future Value"
              value={formatCurrency(results.futureValue)}
              icon="trophy"
              highlight
            />
            <ResultCard
              label={`Interest Earned${roiPct ? `  (+${roiPct}% ROI)` : ''}`}
              value={formatCurrency(results.interestEarned)}
              icon="sparkles"
              valueColor="#8250FF"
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

  freqLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 6,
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
