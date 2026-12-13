import * as Haptics from 'expo-haptics';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { PanResponder, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Canvas, Picture } from '@shopify/react-native-skia';
import {
  CHARS,
  createGame,
  update,
  VH,
  VW,
  type CharacterKind,
  type GameState,
  type Input,
} from '../game/engine';
import { paintFrame } from '../game/render';

export default function Fight() {
  const params = useLocalSearchParams<{ char?: string; foe?: string; diff?: string }>();
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  const isKind = (v?: string): v is CharacterKind => !!v && v in CHARS;
  const char: CharacterKind = isKind(params.char) ? params.char : 'rama';
  const foe: CharacterKind = isKind(params.foe) && params.foe !== char ? params.foe : 'ravan';
  const diff = (Math.min(3, Math.max(1, parseInt(String(params.diff ?? '2'), 10) || 2)) as 1 | 2 | 3);

  const gameRef = useRef<GameState>(createGame(char, foe, diff));
  const inputRef = useRef<Input>({ dx: 0, jump: false, block: false, attack: false, special: false });
  const [picture, setPicture] = useState<unknown>(null);
  const [uiTick, setUiTick] = useState(0);
  const [paused, setPaused] = useState(false);
  const prevHp = useRef<[number, number]>([gameRef.current.player.hp, gameRef.current.enemy.hp]);

  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT).catch(() => {});
    return () => {
      ScreenOrientation.unlockAsync().catch(() => {});
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = Date.now();
    const loop = () => {
      const now = Date.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const g = gameRef.current;
      update(g, dt, inputRef.current);

      if (g.player.hp !== prevHp.current[0] || g.enemy.hp !== prevHp.current[1]) {
        if (g.player.hp < prevHp.current[0] || g.enemy.hp < prevHp.current[1]) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        }
        prevHp.current = [g.player.hp, g.enemy.hp];
      }
      if (g.slowmo > 1.2) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
      }

      setPicture(paintFrame(g));
      setUiTick((t) => (t + 1) % 1000000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const scale = Math.min(width / VW, height / VH);
  const g = gameRef.current;
  void uiTick;

  const joystick = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        inputRef.current.jump = false;
      },
      onPanResponderMove: (_e, gesture) => {
        const dx = Math.max(-1, Math.min(1, gesture.dx / 70));
        inputRef.current.dx = dx;
        if (gesture.dy < -45) inputRef.current.jump = true;
        else inputRef.current.jump = false;
        inputRef.current.block = gesture.dy > 55;
      },
      onPanResponderRelease: () => {
        inputRef.current.dx = 0;
        inputRef.current.jump = false;
        inputRef.current.block = false;
      },
      onPanResponderTerminate: () => {
        inputRef.current.dx = 0;
        inputRef.current.jump = false;
        inputRef.current.block = false;
      },
    })
  ).current;

  const onPause = useCallback(() => {
    gameRef.current.paused = true;
    setPaused(true);
  }, []);

  const resume = () => {
    gameRef.current.paused = false;
    setPaused(false);
  };

  const restart = () => {
    gameRef.current = createGame(char, foe, diff);
    prevHp.current = [gameRef.current.player.hp, gameRef.current.enemy.hp];
    gameRef.current.paused = false;
    setPaused(false);
  };

  const toMenu = () => {
    router.replace('/');
  };

  const showBanner =
    g.phase === 'intro' || g.phase === 'roundEnd' || g.phase === 'matchEnd' || paused;

  return (
    <View style={s.root}>
      <View style={s.stage}>
        <Canvas style={{ width: VW * scale, height: VH * scale }}>
          {picture !== null && <Picture picture={picture as never} />}
        </Canvas>

        <HUD g={g} />

        <View style={s.pauseWrap}>
          <Pressable onPress={onPause} style={s.pauseBtn}>
            <Text style={s.pauseText}>II</Text>
          </Pressable>
        </View>

        <View style={[s.padZone, { width: VW * scale * 0.38, height: VH * scale }]} {...joystick.panHandlers}>
          <View style={s.padHint}>
            <Text style={s.padHintText}>◄ ►</Text>
          </View>
        </View>

        <View style={s.btnZone}>
          <ActionBtn
            label={`⚔ ${CHARS[char].name === 'RAM' || CHARS[char].name === 'LAKSHMAN' ? 'TEER' : CHARS[char].weapon === 'gada' ? 'GADA' : CHARS[char].weapon === 'trishul' ? 'TRISHUL' : CHARS[char].weapon === 'club' ? 'DANDA' : 'TALWAR'}`}
            color="#c62828"
            onPressIn={() => (inputRef.current.attack = true)}
            onPressOut={() => (inputRef.current.attack = false)}
          />
          <ActionBtn
            label={g.player.shakti >= 100 ? '⚡ SUPER!' : '🔥 SHAKTI'}
            color={g.player.shakti >= 100 ? '#ff9100' : '#6a1b9a'}
            glow={g.player.shakti >= 100}
            onPressIn={() => {
              inputRef.current.special = true;
              setTimeout(() => (inputRef.current.special = false), 120);
            }}
            onPressOut={() => (inputRef.current.special = false)}
          />
        </View>

        {showBanner && (
          <View style={s.bannerWrap} pointerEvents={paused || g.phase === 'matchEnd' ? 'auto' : 'none'}>
            <Text style={s.bannerMain}>{paused ? 'VIRAM (PAUSE)' : g.banner}</Text>
            <Text style={s.bannerSub}>{paused ? 'YUDH RUKA HUA HAI' : g.bannerSub}</Text>
            {(paused || g.phase === 'matchEnd') && (
              <View style={s.bannerBtns}>
                {g.phase !== 'matchEnd' && (
                  <Pressable onPress={resume} style={s.bannerBtn}>
                    <Text style={s.bannerBtnText}>▶ JARI RAKHO</Text>
                  </Pressable>
                )}
                <Pressable onPress={restart} style={s.bannerBtn}>
                  <Text style={s.bannerBtnText}>↺ PHIR SE</Text>
                </Pressable>
                <Pressable onPress={toMenu} style={s.bannerBtn}>
                  <Text style={s.bannerBtnText}>☰ MENU</Text>
                </Pressable>
              </View>
            )}
          </View>
        )}

        {g.flash > 0.05 && (
          <View
            pointerEvents="none"
            style={[s.flash, { opacity: Math.min(0.65, g.flash), backgroundColor: g.flashColor }]}
          />
        )}
      </View>
    </View>
  );
}

const HUD = memo(function HUD({ g }: { g: GameState }) {
  const p = g.player;
  const e = g.enemy;
  return (
    <View pointerEvents="none" style={s.hud}>
      <View style={s.hudSide}>
        <View style={s.hpRow}>
          <Text style={s.hudName}>{CHARS[p.kind].emoji} {CHARS[p.kind].name}</Text>
          <View style={s.winPips}>
            {[0, 1].map((i) => (
              <View key={i} style={[s.pip, g.wins[0] > i && s.pipOn]} />
            ))}
          </View>
        </View>
        <View style={s.hpBar}>
          <View style={[s.hpFill, { width: `${(p.hp / p.maxHp) * 100}%`, backgroundColor: '#4caf50' }]} />
        </View>
        <View style={s.shaktiBar}>
          <View
            style={[
              s.hpFill,
              { width: `${p.shakti}%`, backgroundColor: p.shakti >= 100 ? '#ff9100' : '#7b1fa2' },
            ]}
          />
          <Text style={s.shaktiLabel}>{p.shakti >= 100 ? 'SUPER READY! ⚡' : 'SHAKTI'}</Text>
        </View>
      </View>

      <View style={s.hudMid}>
        <Text style={s.timer}>{Math.max(0, Math.ceil(g.time))}</Text>
        <Text style={s.roundLabel}>ROUND {g.round}</Text>
      </View>

      <View style={s.hudSideRight}>
        <View style={s.hpRow}>
          <View style={s.winPips}>
            {[0, 1].map((i) => (
              <View key={i} style={[s.pip, g.wins[1] > i && s.pipOn]} />
            ))}
          </View>
          <Text style={s.hudName}>{CHARS[e.kind].emoji} {CHARS[e.kind].name}{e.phase2 ? ' ⚠' : ''}</Text>
        </View>
        <View style={s.hpBar}>
          <View
            style={[
              s.hpFill,
              { width: `${(e.hp / e.maxHp) * 100}%`, backgroundColor: '#e53935', alignSelf: 'flex-end' },
            ]}
          />
        </View>
        <View style={s.shaktiBar} />
      </View>
    </View>
  );
});

const ActionBtn = memo(function ActionBtn(props: {
  label: string;
  color: string;
  glow?: boolean;
  onPressIn: () => void;
  onPressOut: () => void;
}) {
  return (
    <Pressable
      onPressIn={props.onPressIn}
      onPressOut={props.onPressOut}
      style={({ pressed }) => [
        s.actionBtn,
        { backgroundColor: props.color, opacity: pressed ? 0.75 : 1 },
        props.glow && s.actionGlow,
      ]}
    >
      <Text style={s.actionText}>{props.label}</Text>
    </Pressable>
  );
});

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
  stage: { flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center' },
  hud: {
    position: 'absolute',
    top: 10,
    left: 14,
    right: 14,
    flexDirection: 'row',
    gap: 10,
  },
  hudSide: { flex: 1 },
  hudSideRight: { flex: 1, alignItems: 'flex-end' },
  hpRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  hudName: { color: '#fff3d6', fontWeight: '900', fontSize: 15, letterSpacing: 2, textShadowColor: '#000', textShadowRadius: 4 },
  winPips: { flexDirection: 'row', gap: 4 },
  pip: { width: 11, height: 11, borderRadius: 6, borderWidth: 1.5, borderColor: '#ffd54f' },
  pipOn: { backgroundColor: '#ffd54f' },
  hpBar: {
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'rgba(255,213,79,0.7)',
    backgroundColor: 'rgba(0,0,0,0.55)',
    overflow: 'hidden',
    width: '100%',
  },
  hpFill: { height: '100%' },
  shaktiBar: {
    height: 8,
    marginTop: 3,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,213,79,0.5)',
    backgroundColor: 'rgba(0,0,0,0.5)',
    overflow: 'hidden',
    width: '80%',
    position: 'relative',
  },
  shaktiLabel: {
    position: 'absolute',
    right: 0,
    top: -13,
    color: '#ffd54f',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },
  hudMid: { alignItems: 'center', justifyContent: 'center', minWidth: 90 },
  timer: { color: '#fff', fontSize: 34, fontWeight: '900', textShadowColor: '#000', textShadowRadius: 6 },
  roundLabel: { color: '#ffd54f', fontSize: 11, fontWeight: '700', letterSpacing: 2 },
  pauseWrap: { position: 'absolute', top: 10, right: '50%', marginRight: -22 },
  pauseBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,213,79,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pauseText: { color: '#ffd54f', fontWeight: '900', fontSize: 15 },
  padZone: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    top: 80,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
  },
  padHint: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginLeft: 26,
    marginBottom: 26,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
    backgroundColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  padHintText: { color: 'rgba(255,255,255,0.5)', fontSize: 26, fontWeight: '900' },
  btnZone: {
    position: 'absolute',
    right: 26,
    bottom: 30,
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  actionBtn: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 3,
    borderColor: 'rgba(255,213,79,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowRadius: 10,
    shadowOpacity: 0.6,
  },
  actionGlow: { shadowColor: '#ff9100', shadowOpacity: 1, shadowRadius: 26, borderColor: '#fff' },
  actionText: { color: '#fff', fontWeight: '900', fontSize: 15, textShadowColor: '#000', textShadowRadius: 3 },
  bannerWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(5,2,12,0.55)',
  },
  bannerMain: {
    color: '#ffd54f',
    fontSize: 52,
    fontWeight: '900',
    letterSpacing: 8,
    textShadowColor: '#ff5a2a',
    textShadowRadius: 26,
    textShadowOffset: { width: 0, height: 3 },
  },
  bannerSub: { color: '#f3e3c2', fontSize: 18, letterSpacing: 4, marginTop: 8, fontWeight: '600' },
  bannerBtns: { flexDirection: 'row', gap: 14, marginTop: 30 },
  bannerBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ffd54f',
    backgroundColor: 'rgba(30,10,40,0.85)',
  },
  bannerBtnText: { color: '#fff3d6', fontWeight: '800', fontSize: 14, letterSpacing: 2 },
  flash: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
