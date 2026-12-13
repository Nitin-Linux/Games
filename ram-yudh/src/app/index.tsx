import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Canvas, Circle, Fill, LinearGradient, vec } from '@shopify/react-native-skia';
import { CHARS, ROSTER, type CharacterKind } from '../game/engine';

const GOLD = '#ffd54f';
const DARK = '#12081f';

export default function Home() {
  const router = useRouter();
  const [picking, setPicking] = useState<'p' | 'e'>('p');
  const [player, setPlayer] = useState<CharacterKind>('rama');
  const [enemy, setEnemy] = useState<CharacterKind>('ravan');
  const [diff, setDiff] = useState<1 | 2 | 3>(2);

  const start = () => {
    router.push({ pathname: '/fight', params: { char: player, foe: enemy, diff: String(diff) } });
  };

  const pick = (k: CharacterKind) => {
    if (picking === 'p') {
      setPlayer(k);
      if (enemy === k) setEnemy(k === 'ravan' ? 'meghnad' : 'ravan');
      setPicking('e');
    } else {
      if (k !== player) setEnemy(k);
    }
  };

  const stars = useMemo(() => {
    const arr: React.ReactNode[] = [];
    for (let i = 0; i < 40; i++) {
      const x = (i * 137.5) % 400;
      const y = (i * 89.3) % 200;
      arr.push(<Circle key={i} cx={x * 3} cy={y} r={1 + (i % 3) * 0.6} color="rgba(255,230,180,0.5)" />);
    }
    return arr;
  }, []);

  const ps = CHARS[player];
  const es = CHARS[enemy];

  return (
    <View style={s.root}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Fill>
          <LinearGradient start={vec(0, 0)} end={vec(0, 1)} colors={['#1a0b2e', '#4a1942', '#8a2f2f', '#c96a2a']} />
        </Fill>
        {stars}
        <Circle cx={1060} cy={130} r={90} color="rgba(255,180,80,0.25)" />
        <Circle cx={1060} cy={130} r={55} color="#ffcf6a" />
      </Canvas>

      <View style={s.center}>
        <Text style={s.devnagri}>॥ जय श्री राम ॥</Text>
        <Text style={s.title}>RAM YUDH</Text>
        <Text style={s.subtitle}>8 YODHA • TEER • GADA • DIVYA ASTRA</Text>

        <View style={s.vsRow}>
          <Pressable style={[s.vsCard, picking === 'p' && s.vsCardActive]} onPress={() => setPicking('p')}>
            <Text style={s.vsLabel}>APNA YODHA (PLAY AS)</Text>
            <Text style={s.vsName}>{ps.emoji} {ps.name}</Text>
            <Text style={s.vsTitle}>{ps.title}</Text>
          </Pressable>
          <Text style={s.vsText}>VS</Text>
          <Pressable style={[s.vsCard, picking === 'e' && s.vsCardActive]} onPress={() => setPicking('e')}>
            <Text style={s.vsLabel}>VIRUDDHA (FIGHT AGAINST)</Text>
            <Text style={s.vsName}>{es.emoji} {es.name}</Text>
            <Text style={s.vsTitle}>{es.title}</Text>
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.grid}>
          {ROSTER.map((k) => {
            const c = CHARS[k];
            const isP = player === k;
            const isE = enemy === k;
            return (
              <Pressable
                key={k}
                onPress={() => pick(k)}
                style={[s.charCard, isP && { borderColor: GOLD, backgroundColor: 'rgba(255,213,79,0.16)' }, isE && { borderColor: '#ff5a5a', backgroundColor: 'rgba(255,90,90,0.14)' }]}
              >
                <Text style={s.charEmoji}>{c.emoji}</Text>
                <Text style={s.charName}>{c.name}</Text>
                <Text style={s.charTag}>{c.title}</Text>
                <View style={s.badgeRow}>
                  {isP && <View style={[s.badge, { backgroundColor: GOLD }]}><Text style={s.badgeText}>YODHA</Text></View>}
                  {isE && <View style={[s.badge, { backgroundColor: '#ff5a5a' }]}><Text style={s.badgeText}>VIRUDDHA</Text></View>}
                </View>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={s.bottomRow}>
          <Text style={s.label}>KATHINAI</Text>
          <View style={s.row}>
            {([1, 2, 3] as const).map((d) => (
              <Pressable key={d} onPress={() => setDiff(d)} style={[s.diffBtn, diff === d && s.diffActive]}>
                <Text style={[s.diffText, diff === d && s.diffTextActive]}>
                  {d === 1 ? 'YODHA' : d === 2 ? 'VEER' : 'MAHARATHI'}
                </Text>
              </Pressable>
            ))}
          </View>
          <Pressable onPress={start} style={({ pressed }) => [s.startBtn, pressed && { transform: [{ scale: 0.96 }] }]}>
            <Text style={s.startText}>⚔  YUDH SHURU KARO</Text>
          </Pressable>
        </View>

        <Text style={s.hint}>
          LANDSCAPE mode • Left: drag = chalna, flick up = jump, hold down = block • Right: ⚔ attack, 🔥 SHAKTI (100 pe
          SUPER)
        </Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: DARK },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 12 },
  devnagri: { color: GOLD, fontSize: 13, letterSpacing: 6, opacity: 0.9 },
  title: { color: '#fff3d6', fontSize: 40, fontWeight: '900', letterSpacing: 8, textShadowColor: '#ff8c3a', textShadowRadius: 20, textShadowOffset: { width: 0, height: 3 } },
  subtitle: { color: '#e8c9a0', fontSize: 11, letterSpacing: 3, marginTop: 2 },
  vsRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 10 },
  vsCard: { borderRadius: 12, borderWidth: 2, borderColor: 'rgba(255,213,79,0.35)', backgroundColor: 'rgba(10,5,25,0.6)', paddingVertical: 8, paddingHorizontal: 16, alignItems: 'center', minWidth: 210 },
  vsCardActive: { borderColor: GOLD, backgroundColor: 'rgba(255,213,79,0.12)' },
  vsLabel: { color: '#e8c9a0', fontSize: 9, letterSpacing: 2, fontWeight: '700' },
  vsName: { color: '#fff', fontSize: 20, fontWeight: '900', letterSpacing: 2, marginTop: 2 },
  vsTitle: { color: GOLD, fontSize: 10, letterSpacing: 1 },
  vsText: { color: '#ff5a5a', fontSize: 24, fontWeight: '900', textShadowColor: '#000', textShadowRadius: 6 },
  grid: { flexDirection: 'row', gap: 10, paddingHorizontal: 10, marginTop: 12 },
  charCard: { width: 108, padding: 8, borderRadius: 12, borderWidth: 2, borderColor: 'rgba(255,213,79,0.3)', backgroundColor: 'rgba(10,5,25,0.6)', alignItems: 'center' },
  charEmoji: { fontSize: 26 },
  charName: { color: '#fff', fontSize: 13, fontWeight: '800', letterSpacing: 1, marginTop: 2 },
  charTag: { color: '#d9b98a', fontSize: 7.5, textAlign: 'center' },
  badgeRow: { flexDirection: 'row', gap: 4, marginTop: 4, minHeight: 14 },
  badge: { borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  badgeText: { color: '#1a0b2e', fontSize: 7.5, fontWeight: '900', letterSpacing: 0.5 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 12 },
  label: { color: GOLD, fontSize: 12, letterSpacing: 4, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 8 },
  diffBtn: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1.5, borderColor: 'rgba(255,213,79,0.4)' },
  diffActive: { backgroundColor: GOLD },
  diffText: { color: '#e8c9a0', fontWeight: '700', fontSize: 12, letterSpacing: 1 },
  diffTextActive: { color: '#1a0b2e' },
  startBtn: { backgroundColor: '#c62828', paddingVertical: 11, paddingHorizontal: 34, borderRadius: 12, borderWidth: 2, borderColor: GOLD, shadowColor: '#ff5a2a', shadowOpacity: 0.8, shadowRadius: 16 },
  startText: { color: '#fff3d6', fontSize: 17, fontWeight: '900', letterSpacing: 3 },
  hint: { color: 'rgba(232,201,160,0.75)', fontSize: 10, textAlign: 'center', marginTop: 10, maxWidth: 640, lineHeight: 15 },
});
