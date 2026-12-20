/** Adornos de Navidad por encima de la app: luces en el borde de arriba y Papá Noel con su trineo. */
import { useEffect, useMemo } from 'react';
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import trineo from '@/lib/trineo.json';

const nativo = Platform.OS !== 'web';
const COLORES = ['#FF4D4D', '#34D399', '#FFD54A', '#60A5FA'];

/** Una tira de bombillas que parpadean en tres turnos. */
export function LucesNavidad() {
  const { width } = useWindowDimensions();
  const { top } = useSafeAreaInsets();
  const turnos = useMemo(() => [0, 1, 2].map(() => new Animated.Value(1)), []);

  useEffect(() => {
    const anims = turnos.map((v, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 450),
          Animated.timing(v, { toValue: 0.25, duration: 700, useNativeDriver: nativo }),
          Animated.timing(v, { toValue: 1, duration: 700, useNativeDriver: nativo }),
          Animated.delay(900 - i * 150),
        ]),
      ),
    );
    anims.forEach((a) => a.start());
    return () => anims.forEach((a) => a.stop());
  }, [turnos]);

  const n = Math.max(6, Math.floor(width / 28));
  const hueco = width / n;
  return (
    <View
      pointerEvents="none"
      style={[styles.capa, { top, height: 12, zIndex: 49 }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants">
      {Array.from({ length: n }, (_, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute',
            left: hueco * i + hueco / 2 - 3,
            top: i % 2 ? 3 : 0,
            width: 6,
            height: 8,
            borderRadius: 3,
            backgroundColor: COLORES[i % COLORES.length],
            opacity: turnos[i % 3],
            shadowColor: COLORES[i % COLORES.length],
            shadowOpacity: 0.9,
            shadowRadius: 5,
            shadowOffset: { width: 0, height: 0 },
          }}
        />
      ))}
    </View>
  );
}

const ESCALA = 0.8;

/** El dibujo de Papá Noel, el trineo y los renos, hecho con formas (rectángulos y círculos). */
function DibujoTrineo() {
  return (
    <View style={{ width: trineo.ancho * ESCALA, height: trineo.alto * ESCALA }}>
      {trineo.formas.map((f, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: f.x * ESCALA,
            top: f.y * ESCALA,
            width: f.w * ESCALA,
            height: f.h * ESCALA,
            backgroundColor: f.c,
            borderRadius: Math.min(f.rad, f.w / 2, f.h / 2) * ESCALA,
            opacity: f.op,
            transform: f.rot ? [{ rotate: `${f.rot}deg` }] : undefined,
          }}
        />
      ))}
    </View>
  );
}

/** Papá Noel con su trineo y los renos cruzando la pantalla de lado a lado, de vez en cuando. */
export function TrineoNavidad() {
  const { width } = useWindowDimensions();
  const { top } = useSafeAreaInsets();
  const x = useMemo(() => new Animated.Value(0), []);
  const ancho = trineo.ancho * ESCALA;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(4000),
        Animated.timing(x, {
          toValue: 1,
          duration: 16000,
          easing: Easing.linear,
          useNativeDriver: nativo,
        }),
        Animated.timing(x, { toValue: 0, duration: 0, useNativeDriver: nativo }),
        Animated.delay(26000),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [x]);

  return (
    <View
      pointerEvents="none"
      style={[styles.capa, { top: top + 10, height: trineo.alto * ESCALA + 12, zIndex: 51 }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants">
      <Animated.View
        style={{
          position: 'absolute',
          left: 0,
          width: ancho,
          transform: [
            {
              translateX: x.interpolate({ inputRange: [0, 1], outputRange: [-ancho, width + 10] }),
            },
            {
              translateY: x.interpolate({
                inputRange: [0, 0.25, 0.5, 0.75, 1],
                outputRange: [4, -2, 5, -2, 4],
              }),
            },
          ],
        }}>
        <DibujoTrineo />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  capa: { position: 'absolute', left: 0, right: 0, overflow: 'hidden' },
});
