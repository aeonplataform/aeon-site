import path from "node:path";
import { Document, Font, Image, Page, Path, renderToBuffer, StyleSheet, Svg, Text, View } from "@react-pdf/renderer";
import { arc, DIMENSION_LABEL, INITIAL_NOTE, LEVEL_LABEL, levelSteps, longDate, PATH_LABEL, type Reading, readingOf } from "@/components/presence/reading";
import { sample } from "@/components/presence/sample";
import { noStore } from "@/lib/request";
import { type ProductResult, readResult } from "@/lib/result";

const font = (name: string) => path.join(process.cwd(), "src/components/presence/fonts", name);
Font.register({
  family: "Inter Tight",
  fonts: [
    { src: font("inter-tight-400.woff"), fontWeight: 400 },
    { src: font("inter-tight-700.woff"), fontWeight: 700 },
  ],
});
Font.register({ family: "Bodoni Moda", fonts: [{ src: font("bodoni-moda-500-italic.woff"), fontStyle: "italic" }] });
Font.registerHyphenationCallback((w) => [w]);

const INK = "#173C56";
const SKY = "#5989AA";
const CREAM = "#FFF6F6";
const RINGS = [SKY, "#3F7090", INK];

const s = StyleSheet.create({
  page: { paddingTop: 36, paddingBottom: 44, paddingHorizontal: 50, fontFamily: "Inter Tight", fontSize: 10.2, lineHeight: 1.45, color: "#2B3F4D", backgroundColor: "#FFFDFB" },
  cover: { marginTop: -36, marginHorizontal: -50, paddingTop: 32, paddingBottom: 24, paddingHorizontal: 50, backgroundColor: INK, color: CREAM },
  logo: { width: 74, marginBottom: 14 },
  kicker: { fontSize: 9.5, color: "#C9D8E4" },
  h1: { fontSize: 36, fontWeight: 700, letterSpacing: -1.2, lineHeight: 1.05, marginTop: 6 },
  em: { fontFamily: "Bodoni Moda", fontStyle: "italic", fontWeight: 400, letterSpacing: -0.4 },
  lead: { fontSize: 12.5, lineHeight: 1.55, color: INK, marginTop: 18 },
  h2: { fontSize: 18, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.15, color: INK, marginBottom: 7 },
  h3: { fontSize: 11.5, fontWeight: 700, letterSpacing: -0.15, color: INK },
  dim: { paddingVertical: 6.5, borderBottomWidth: 0.7, borderBottomColor: "#D9DFE3" },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  level: { fontSize: 9.5, color: INK },
  box: { marginTop: 8, padding: 14, backgroundColor: "#F1E6D9", color: INK },
  item: { paddingLeft: 11, borderLeftWidth: 2, marginBottom: 8 },
  foot: { position: "absolute", top: 806, left: 50, width: 495, lineHeight: 1.2, flexDirection: "row", justifyContent: "space-between", fontSize: 8, color: "#55677A" },
});

function Item({ titulo, texto, color }: { titulo: string; texto: string; color: string }) {
  return (
    <View style={[s.item, { borderLeftColor: color }]} wrap={false}>
      <Text style={s.h3}>{titulo}</Text>
      <Text>{texto}</Text>
    </View>
  );
}

function Devolutiva({ found, r }: { found: ProductResult; r: Reading }) {
  const date = longDate(found.createdAt);
  return (
    <Document title="Diagnóstico AEON Presence" author="AEON" language="pt-BR">
      <Page size="A4" style={s.page}>
        <View style={s.foot} fixed>
          <Text>AEON Presence. Análise inicial de {date}.</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} de ${totalPages}`} />
        </View>
        <View style={s.cover}>
          {/* eslint-disable-next-line jsx-a11y/alt-text -- componente do PDF, sem atributo alt */}
          <Image src={path.join(process.cwd(), "public/images/aeon-logo-branco.png")} style={s.logo} />
          <View style={s.row}>
            <View style={{ width: 330 }}>
              <Text style={s.kicker}>Diagnóstico AEON Presence, {date}</Text>
              <Text style={s.h1}>
                {found.firstName}, este é o <Text style={s.em}>seu momento.</Text>
              </Text>
            </View>
            <Svg viewBox="0 0 200 200" style={{ width: 130, height: 130 }}>
              {r.dimensoes.flatMap((d, i) =>
                [44, 64, 84].map((radius, n) => (
                  <Path key={`${d.id}${n}`} d={arc(100, 100, radius, i * 60 + 3, i * 60 + 57)} fill="none" stroke={n < levelSteps(d.nivel) ? CREAM : "#3A5F79"} strokeWidth={14} />
                )),
              )}
            </Svg>
          </View>
        </View>
        <Text style={s.lead}>{r.resumo}</Text>

        <View style={{ marginTop: 18 }}>
          <Text style={s.h2} minPresenceAhead={60}>
            Seis dimensões da sua presença
          </Text>
          {r.dimensoes.map((d) => (
            <View key={d.id} style={s.dim} wrap={false}>
              <View style={s.row}>
                <Text style={s.h3}>{DIMENSION_LABEL[d.id].name}</Text>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  {RINGS.map((_, n) => (
                    <View key={n} style={{ width: 11, height: 4, marginRight: 2, backgroundColor: n < levelSteps(d.nivel) ? INK : "#C9D6E0" }} />
                  ))}
                  <Text style={[s.level, { marginLeft: 5 }]}>{LEVEL_LABEL[d.nivel]}</Text>
                </View>
              </View>
              <Text style={{ marginTop: 2 }}>{d.leitura}</Text>
            </View>
          ))}
        </View>

        <View break>
          <Text style={s.h2} minPresenceAhead={60}>
            O que já sustenta você
          </Text>
          {r.fortes.map((i) => (
            <Item key={i.titulo} {...i} color={INK} />
          ))}
        </View>
        <View style={{ marginTop: 10 }}>
          <Text style={s.h2} minPresenceAhead={60}>
            O que está segurando
          </Text>
          {r.gargalos.map((i) => (
            <Item key={i.titulo} {...i} color="#E1CCB3" />
          ))}
        </View>
        <View style={{ marginTop: 10 }}>
          <Text style={s.h2} minPresenceAhead={60}>
            O que pode se desenvolver
          </Text>
          {r.oportunidades.map((i) => (
            <Item key={i.titulo} {...i} color={SKY} />
          ))}
        </View>

        <View style={s.box} wrap={false}>
          <Text style={s.h2}>Por onde começar</Text>
          <Text>{r.direcionamento}</Text>
        </View>
        <View style={[s.box, { marginTop: 0, backgroundColor: INK, color: CREAM }]} wrap={false}>
          <Text style={{ fontSize: 9.5, color: "#C9D8E4" }}>Nossa recomendação de próximo passo</Text>
          <Text style={[s.h2, { color: CREAM, marginTop: 3, marginBottom: 6 }]}>{PATH_LABEL[r.recomendacao.caminho]}</Text>
          <Text>{r.recomendacao.texto}</Text>
        </View>

        <View style={{ marginTop: 10, fontSize: 9 }} wrap={false}>
          <Text style={s.h3}>Como esta análise foi feita</Text>
          <Text>{INITIAL_NOTE}</Text>
          <Text>Fontes usadas: {found.sources.join(", ").toLowerCase()}.</Text>
          {r.confirmar.length > 0 && (
            <>
              <Text style={[s.h3, { marginTop: 8 }]}>O que a nossa equipe ainda precisa confirmar</Text>
              {r.confirmar.map((c) => (
                <Text key={c}>{c}</Text>
              ))}
            </>
          )}
        </View>

      </Page>
    </Document>
  );
}

/** PDF da devolutiva de quem está com o acesso individual neste navegador. */
export async function GET(req: Request) {
  const demo = sample(new URL(req.url).searchParams.get("exemplo") ?? undefined);
  const found = demo ?? (await readResult("presence"));
  const reading = found && readingOf(found);
  if (!found || !reading) return new Response(null, { status: 303, headers: { ...noStore, Location: "/presence/resultado" } });
  const pdf = await renderToBuffer(<Devolutiva found={found} r={reading} />);
  return new Response(new Uint8Array(pdf), {
    headers: {
      ...noStore,
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="diagnostico-aeon-presence.pdf"',
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
