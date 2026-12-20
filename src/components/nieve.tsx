/** Nieve que cae despacio por encima de la app en Navidad. No se puede tocar: deja pasar los toques. */
import { useEffect, useMemo, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Platform,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

/** Cuántos copos: unos 70 en móvil y hasta 130 en pantallas anchas. */
const copos = (ancho: number) => Math.max(70, Math.min(130, Math.round(ancho / 11)));

function Copo({ ancho, alto, i }: { ancho: number; alto: number; i: number }) {
  const caida = useMemo(() => new Animated.Value(0), []);
  const cfg = useMemo(() => {
    const r = (n: number) => {
      const x = Math.sin((i + 1) * 9301 + n * 49297) * 233280;
      return x - Math.floor(x);
    };
    return {
      x: r(1) * ancho,
      tam: 2 + Math.round(r(2) * 6),
      dur: 7000 + r(3) * 9000,
      retardo: r(4) * 8000,
      balanceo: 10 + r(5) * 22,
      opacidad: 0.4 + r(6) * 0.5,
    };
  }, [i, ancho]);

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(cfg.retardo),
        Animated.timing(caida, {
          toValue: 1,
          duration: cfg.dur,
          easing: Easing.linear,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(caida, { toValue: 0, duration: 0, useNativeDriver: Platform.OS !== 'web' }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [caida, cfg]);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: cfg.x,
        top: -12,
        width: cfg.tam,
        height: cfg.tam,
        borderRadius: cfg.tam / 2,
        backgroundColor: '#FFFFFF',
        opacity: cfg.opacidad,
        transform: [
          { translateY: caida.interpolate({ inputRange: [0, 1], outputRange: [0, alto + 24] }) },
          {
            translateX: caida.interpolate({
              inputRange: [0, 0.25, 0.5, 0.75, 1],
              outputRange: [0, cfg.balanceo, 0, -cfg.balanceo, 0],
            }),
          },
        ],
      }}
    />
  );
}

export function NieveNavidad() {
  const { width, height } = useWindowDimensions();
  const [quieto, setQuieto] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then(setQuieto)
      .catch(() => {});
  }, []);
  if (quieto) return null;
  return (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { zIndex: 50, overflow: 'hidden' }]}>
      {Array.from({ length: copos(width) }, (_, i) => (
        <Copo key={i} i={i} ancho={width} alto={height} />
      ))}
    </View>
  );
}
