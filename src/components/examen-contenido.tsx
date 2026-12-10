'use no memo'; // lee el horario y los cursos, que cambian: el React Compiler no debe memorizarlo

/** Lo que entra en un examen: la descripción y los archivos de las unidades del módulo que se indican. */
import Feather from '@expo/vector-icons/Feather';
import * as WebBrowser from 'expo-web-browser';
import { Pressable, View } from 'react-native';

import { T } from '@/components/obs';
import type { Archivo } from '@/lib/data';
import { archivoDelExamen, bloquesDelExamen } from '@/lib/examen-contenido';
import { avisar } from '@/lib/dialogo';
import { formatoTamano, useDownloads } from '@/lib/downloads';
import { type Examen, moduloDe } from '@/lib/horario';
import { useMoodle } from '@/lib/store';
import { useCourseContents } from '@/lib/use-course-contents';

export function ExamenContenido({ examen, color }: { examen: Examen; color: string }) {
  const { snapshot } = useMoodle();
  const { abrir } = useDownloads();
  const curso =
    examen.contenido?.length || examen.archivos?.length
      ? (snapshot?.courses ?? []).find((c) => moduloDe(c.fullname) === examen.modulo)
      : undefined;
  const { contenido, cargando } = useCourseContents(curso?.id ?? 0);

  if (!examen.descripcion && !examen.contenido?.length && !examen.archivos?.length) return null;

  const pedidos = examen.contenido ?? [];
  const bloques = contenido ? bloquesDelExamen(contenido.bloques, pedidos) : [];

  const abrirArchivo = (f: Archivo) =>
    abrir(f).catch((e) => avisar('No se pudo abrir', (e as Error).message));

  return (
    <View style={{ gap: 10, marginTop: 8 }}>
      {examen.descripcion ? (
        <T s={13} lh={19} c="#C9C9D3">
          {examen.descripcion}
        </T>
      ) : null}
      {examen.archivos?.length ? (
        <View style={{ gap: 8 }}>
          <T k="mono" up w={700} s={9.5} ls={0.2} c={color}>
            Archivos del examen
          </T>
          {examen.archivos.map((a) => {
            const f = contenido ? archivoDelExamen(contenido.bloques, a.nombre)[0] : undefined;
            return (
              <Pressable
                key={a.nombre}
                disabled={!f}
                onPress={() => f && abrirArchivo(f)}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Feather name="file-text" size={14} color={color} />
                <View style={{ flex: 1 }}>
                  <T s={12.5} c="#E4E4EA" numberOfLines={2}>
                    {a.nombre}
                  </T>
                  {a.paginas ? (
                    <T k="mono" s={10} c={color}>
                      Págs. {a.paginas}
                    </T>
                  ) : null}
                </View>
                {!f ? (
                  <T k="mono" s={9.5} c="#6B6B77">
                    {cargando ? 'Cargando…' : curso ? 'No encontrado' : 'Sin Moodle'}
                  </T>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      ) : null}
      {pedidos.length ? (
        <View style={{ gap: 8 }}>
          <T k="mono" up w={700} s={9.5} ls={0.2} c={color}>
            Contenido del examen
          </T>
          {!curso ? (
            <T s={12} c="#8E8E9C">
              Conecta Moodle para ver los archivos de: {pedidos.join(', ')}.
            </T>
          ) : !contenido ? (
            <T s={12} c="#8E8E9C">
              {cargando ? 'Cargando el curso…' : 'No se pudo cargar el curso.'}
            </T>
          ) : (
            <>
              {bloques.map((b) => (
                <View key={b.id} style={{ gap: 4 }}>
                  <T s={12.5} w={700} c="#E4E4EA">
                    {b.nombre}
                  </T>
                  {b.modulos.flatMap((m) =>
                    m.archivos.length
                      ? m.archivos.map((f) => (
                          <Pressable
                            key={`${m.cmid}-${f.fileurl}-${f.nombre}`}
                            onPress={() => abrirArchivo(f)}
                            style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <Feather name="file-text" size={14} color={color} />
                            <T s={12.5} c="#E4E4EA" numberOfLines={2} style={{ flex: 1 }}>
                              {f.nombre}
                            </T>
                            <T k="mono" s={9.5} c="#6B6B77">
                              {formatoTamano(f.size)}
                            </T>
                          </Pressable>
                        ))
                      : m.enlace || m.url
                        ? [
                            <Pressable
                              key={m.cmid}
                              onPress={() => WebBrowser.openBrowserAsync(m.enlace ?? m.url ?? '')}
                              style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                              <Feather name="link" size={14} color={color} />
                              <T s={12.5} c="#E4E4EA" numberOfLines={2} style={{ flex: 1 }}>
                                {m.nombre}
                              </T>
                            </Pressable>,
                          ]
                        : [],
                  )}
                </View>
              ))}
              {pedidos.length > bloques.length ? (
                <T s={11.5} c="#8E8E9C">
                  No encuentro en Moodle:{' '}
                  {pedidos
                    .filter((p) => !bloquesDelExamen(contenido.bloques, [p]).length)
                    .join(', ')}
                  .
                </T>
              ) : null}
            </>
          )}
        </View>
      ) : null}
    </View>
  );
}
