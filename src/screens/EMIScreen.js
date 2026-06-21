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
import { calcEMI, formatCurrency } from '../utils/calculations';
import { useAd } from '../context/AdContext';
import { COLORS, SPACING, RADIUS } from '../utils/theme';

const TENURE_OPTIONS = [
  { label: 'Years', value: 'years' },
  { label: 'Months', value: 'months' },
];

export default function EMIScreen() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate]           = useState('');
  const [tenure, setTenure]       = useState('');
  const [tenureUnit, setTenureUnit] = useState('years');
  const [results, setResults]     = useState(null);
  const resultAnim = useRef(new Animated.Value(0)).current;
  const triggerAd = useAd();

  const handleCalculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const t = parseFloat(tenure);
    if (!p || !r || !t || p <= 0 || r <= 0 || t <= 0) return;

    const months = tenureUnit === 'years' ? t * 12 : t;
    const res = calcEMI(p, r, months);

    resultAnim.setValue(0);
    setResults(res);
    Animated.spring(resultAnim, {
      toValue: 1, tension: 60, friction: 9, useNativeDriver: true,
    }).start();

    triggerAd();
  };

  const isReady = principal && rate && tenure;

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
        <LinearGradient colors={COLORS.gradientHeader} style={styles.header}>
          <View style={styles.appBrand}>
            <Ionicons name="calculator" size={14} color={COLORS.accent} />
            <Text style={styles.appName}>FinCalc Pro</Text>
          </View>
          <View style={styles.screenIconWrap}>
            <Ionicons name="home" size={30} color={COLORS.accent} />
          </View>
          <Text style={styles.screenTitle}>EMI Calculator</Text>
          <Text style={styles.screenSubtitle}>Mortgage & Loan Repayment</Text>
        </LinearGradient>

        {/* ── Inputs ────────────────────────────────────────── */}
        <View style={styles.card}>
          <InputField
            label="Principal Amount"
            value={principal}
            onChangeText={setPrincipal}
            placeholder="e.g. 5,00,000"
            prefix="₹"
          />
          <InputField
            label="Annual Interest Rate"
            value={rate}
            onChangeText={setRate}
            placeholder="e.g. 8.5"
            suffix="%"
          />
          <View style={styles.tenureRow}>
            <View style={styles.tenureInput}>
              <InputField
                label="Tenure"
                value={tenure}
                onChangeText={setTenure}
                placeholder={tenureUnit === 'years' ? 'e.g. 20' : 'e.g. 240'}
              />
            </View>
            <View style={styles.tenureToggle}>
              <Text style={styles.toggleLabel}>Unit</Text>
              <SegmentedControl
                options={TENURE_OPTIONS}
                selected={tenureUnit}
                onSelect={setTenureUnit}
              />
            </View>
          </View>
        </View>

        {/* ── Calculate Button ──────────────────────────────── */}
        <TouchableOpacity onPress={handleCalculate} activeOpacity={0.85} disabled={!isReady}>
          <LinearGradient
            colors={isReady ? COLORS.gradientButton : COLORS.gradientButtonDisabled}
            style={styles.btn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons
              name="calculator"
              size={20}
              color={isReady ? '#0A1628' : COLORS.textMuted}
            />
            <Text style={[styles.btnText, !isReady && styles.btnTextDisabled]}>
              Calculate EMI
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
              label="Monthly EMI"
              value={formatCurrency(results.emi)}
              icon="cash"
              highlight
            />
            <ResultCard
              label="Total Interest Payable"
              value={formatCurrency(results.totalInterest)}
              icon="trending-up"
              valueColor={COLORS.warning}
            />
            <ResultCard
              label="Total Payment"
              value={formatCurrency(results.totalPayment)}
              icon="wallet"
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
    backgroundColor: COLORS.accentGlow,
    borderWidth: 1,
    borderColor: 'rgba(240,180,41,0.3)',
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

  tenureRow: { flexDirection: 'row', alignItems: 'flex-end' },
  tenureInput: { flex: 1, marginRight: 12 },
  tenureToggle: { marginBottom: SPACING.md },
  toggleLabel: {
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
