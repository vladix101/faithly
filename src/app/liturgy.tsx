import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton, Ornament, Screen, Segmented, T } from '@/components/ui';
import { LITURGY, SPEAKERS, type LiturgyPart } from '@/lib/liturgy';
import { useApp } from '@/state/app';
import { fonts, space } from '@/theme/tokens';

type Mode = 'all' | 'hymns';

export default function LiturgyScreen() {
  const { colors, ui, c, settings, update } = useApp();
  const [mode, setMode] = useState<Mode>('all');
  const scale = settings.readingScale;
  const setScale = (delta: number) => update('readingScale', Math.round(Math.min(1.8, Math.max(0.8, scale + delta)) * 10) / 10);
  const all = mode === 'all';

  const note = (text: string) => (
    <T variant="small" muted style={{ fontFamily: fonts.serifItalic, marginTop: space.s }}>
      {c(text)}
    </T>
  );

  const renderPart = (part: LiturgyPart, key: string) => {
    // The hymns view shows only what the people sing, without exclamations and explanations.
    const lines = all ? part.lines : part.lines.filter((l) => l.who === 'people');
    return (
      <View key={key} style={styles.part}>
        <View style={styles.partTitle}>
          {part.hymn ? <Ionicons name="musical-notes" size={18} color={colors.gold} /> : null}
          <T variant="title" accessibilityRole="header" color={part.hymn ? colors.gold : undefined} style={{ flex: 1 }}>
            {c(part.title)}
          </T>
        </View>
        {all && part.note ? note(part.note) : null}
        {lines.map((l, i) => (
          <View key={i} style={styles.line}>
            {all ? (
              <T variant="caption" color={l.who === 'people' ? colors.gold : colors.inkMuted} style={styles.speaker}>
                {ui(SPEAKERS[l.who])}
              </T>
            ) : null}
            <T
              variant="reading"
              style={{
                fontSize: 18 * scale,
                lineHeight: 18 * scale * 1.6,
                fontFamily: l.who === 'people' && part.hymn ? fonts.serifMedium : fonts.serif,
              }}>
              {c(l.text)}
            </T>
            {l.translation ? (
              <T variant="body" muted style={{ fontFamily: fonts.serifItalic, fontSize: 16 * scale, lineHeight: 16 * scale * 1.55, marginTop: 2 }}>
                {c(l.translation)}
              </T>
            ) : null}
          </View>
        ))}
        {all && part.after ? note(part.after) : null}
      </View>
    );
  };

  return (
    <Screen edges={['bottom']}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <View style={{ flexDirection: 'row' }}>
              <IconButton icon="remove" label={ui('Smanji tekst')} onPress={() => setScale(-0.1)} />
              <IconButton icon="add" label={ui('Povećaj tekst')} onPress={() => setScale(0.1)} />
            </View>
          ),
        }}
      />
      <T variant="heading" accessibilityRole="header">
        {c('Божанствена Литургија Светог Јована Златоустог')}
      </T>
      <T variant="small" muted style={{ marginTop: space.xs }}>
        {ui('Pesme su napisane onako kako se pevaju (crkvenoslovenski), a ispod je srpski prevod.')}
      </T>
      <View style={{ marginTop: space.l }}>
        <Segmented
          options={[
            { value: 'all', label: ui('Ceo poredak') },
            { value: 'hymns', label: ui('Samo pesme') },
          ]}
          value={mode}
          onChange={setMode}
        />
      </View>
      {LITURGY.map((section, si) => {
        const parts = all ? section.parts : section.parts.filter((p) => p.hymn);
        return (
          <View key={si}>
            <Ornament style={{ marginTop: space.xl, marginBottom: space.m }} />
            <T variant="heading" accessibilityRole="header" style={{ textAlign: 'center' }}>
              {c(section.title)}
            </T>
            {all ? section.intro?.map((p, i) => <View key={i}>{note(p)}</View>) : null}
            {parts.map((p, pi) => renderPart(p, `${si}-${pi}`))}
          </View>
        );
      })}
      <T variant="caption" muted style={{ marginTop: space.xl }}>
        {ui('Izvor teksta: Parohija Aleksandrovac, „Tekst Svete Liturgije” (parohijaaleksandrovacka.blogspot.com).')}
      </T>
    </Screen>
  );
}

const styles = StyleSheet.create({
  part: { marginTop: space.xl },
  partTitle: { flexDirection: 'row', alignItems: 'center', gap: space.s, marginBottom: space.xs },
  line: { marginTop: space.s },
  speaker: { textTransform: 'uppercase', letterSpacing: 0.8 },
});
