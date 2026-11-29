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
  const { colors, ui, settings, update } = useApp();
  const [mode, setMode] = useState<Mode>('all');
  const scale = settings.readingScale;
  const setScale = (delta: number) => update('readingScale', Math.round(Math.min(1.8, Math.max(0.8, scale + delta)) * 10) / 10);

  const renderPart = (part: LiturgyPart, key: string) => {
    // In the hymns view show only what the people sing, not the surrounding exclamations.
    const lines = mode === 'hymns' ? part.lines.filter((l) => l.who === 'people') : part.lines;
    return (
      <View key={key} style={styles.part}>
        <View style={styles.partTitle}>
          {part.hymn ? <Ionicons name="musical-notes" size={18} color={colors.gold} /> : null}
          <T variant="title" accessibilityRole="header" color={part.hymn ? colors.gold : undefined} style={{ flex: 1 }}>
            {ui(part.title)}
          </T>
        </View>
        {part.note ? (
          <T variant="small" muted style={{ fontFamily: fonts.serifItalic, marginBottom: space.s }}>
            {ui(part.note)}
          </T>
        ) : null}
        {lines.map((l, i) => (
          <View key={i} style={styles.line}>
            {mode === 'all' ? (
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
              {ui(l.text)}
            </T>
          </View>
        ))}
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
        {ui('Božanstvena Liturgija Svetog Jovana Zlatoustog')}
      </T>
      <T variant="small" muted style={{ marginTop: space.xs }}>
        {ui(
          'Poredak službe kako je čuju vernici: jektenije, vozglasi sveštenika i odgovori i pesme naroda. Tihe sveštenikove molitve nisu navedene. Pojedini delovi menjaju se prema danu i praksi hrama.',
        )}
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
        const parts = mode === 'hymns' ? section.parts.filter((p) => p.hymn) : section.parts;
        return (
          <View key={si}>
            <Ornament style={{ marginTop: space.xl, marginBottom: space.m }} />
            <T variant="heading" accessibilityRole="header" style={{ textAlign: 'center' }}>
              {ui(section.title)}
            </T>
            {section.intro && mode === 'all' ? (
              <T variant="small" muted style={{ marginTop: space.s, textAlign: 'center' }}>
                {ui(section.intro)}
              </T>
            ) : null}
            {parts.map((p, pi) => renderPart(p, `${si}-${pi}`))}
          </View>
        );
      })}
      <T variant="caption" muted style={{ marginTop: space.xl }}>
        {ui('Tekst: Liturgija Svetog Jovana Zlatoustog (IV vek), srpski prevod za Faithly. Faithly nije zvanično izdanje Srpske pravoslavne crkve.')}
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
