import { AdminForm, F, GalleryUpload, ImageUpload, ListEditor, Section, VideoUpload } from "@/components/admin/ui";
import { saveSettings } from "@/lib/admin/actions";
import { requireStaff } from "@/lib/admin/auth";
import { DEFAULT_FRONT_STATUS, FAQ, FRONTS } from "@/lib/content";
import { mergeSettings } from "@/lib/data";
import type { Settings } from "@/lib/types";

export default async function Configuracoes() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("site_settings").select("data").eq("id", 1).maybeSingle();
  const s: Settings = mergeSettings(data?.data);
  const faq = s.faq.length ? s.faq : [...FAQ];
  return (
    <div className="max-w-3xl">
      <h1 className="display text-[2.6rem]">Configurações</h1>
      <div className="mt-10">
        <AdminForm action={saveSettings}>
          <Section title="Atendimento">
            <F label="WhatsApp oficial" name="whatsapp" defaultValue={s.whatsapp} hint="Com código do país e DDD, só números. Ex.: 5511999999999" required />
            <F label="Instagram" name="instagram" defaultValue={s.instagram} placeholder="aeon.plataforma" />
            <F label="E-mail de contato" name="email" type="email" defaultValue={s.email} />
          </Section>
          <Section title="Mensagens automáticas do WhatsApp">
            <F label="Site e página inicial" name="wa_msg_home" defaultValue={s.wa_msg_home} textarea rows={2} />
            <F label="Publique conosco" name="wa_msg_publicacao" defaultValue={s.wa_msg_publicacao} textarea rows={2} />
            <F label="Coautoria" name="wa_msg_coautoria" defaultValue={s.wa_msg_coautoria} textarea rows={2} />
          </Section>
          <Section title="Institucional">
            <F label="Nome da fundadora" name="founder_name" defaultValue={s.founder_name} />
            <VideoUpload name="founder_video_url" label="Vídeo institucional da fundadora" defaultValue={s.founder_video_url} folder="institucional" hint="Opcional. Aparece na página Sobre quando preenchido." />
            <F label="Cofundador" name="cofounder_name" defaultValue={s.cofounder_name} hint="Aparece na página Sobre e na carta dos fundadores." />
            <F label="Texto sobre o cofundador" name="cofounder_bio" defaultValue={s.cofounder_bio} textarea rows={4} hint="Opcional. Só aparece quando preenchido." />
            <ImageUpload
              name="founders_photo_url"
              label="Foto dos fundadores juntos"
              defaultValue={s.founders_photo_url}
              folder="institucional"
              hint="Hoje usa a fotografia original do brandbook. Envie o arquivo em alta resolução quando tiver."
            />
            <GalleryUpload
              name="home_strip"
              label="Esteira de fotografias da página inicial"
              defaultValue={s.home_strip ?? []}
              folder="institucional"
            />
            <p className="hint -mt-3">Use apenas fotos reais: lançamentos, entregas, bastidores, detalhes das obras. A ordem segue a do envio.</p>
            <ImageUpload name="cofounder_photo_url" label="Foto do cofundador" defaultValue={s.cofounder_photo_url} folder="institucional" />
            <F label="Texto sobre a fundadora" name="founder_bio" defaultValue={s.founder_bio} textarea rows={7} hint="Separe parágrafos com uma linha em branco. Se ficar vazio, o site usa o texto enviado em dezembro de 2026." />
            <ImageUpload name="founder_photo_url" label="Foto profissional da fundadora" defaultValue={s.founder_photo_url} folder="institucional" />
            <input type="hidden" name="hero_image_url" value={s.hero_image_url} />
            <div className="grid gap-6 md:grid-cols-2">
              <F label="Razão social" name="legal_name" defaultValue={s.legal_name} />
              <F label="CNPJ" name="cnpj" defaultValue={s.cnpj} />
            </div>
            <input type="hidden" name="company_name" value={s.company_name} />
          </Section>
          <Section
            title="Frentes do ecossistema"
            description="Defina o que aparece como disponível. Em desenvolvimento mostra a frente com esse aviso; oculta tira a frente do site."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {FRONTS.map((f) => (
                <div key={f.key} className="field">
                  <label htmlFor={`front-${f.key}`}>{f.name}</label>
                  <select className="input" id={`front-${f.key}`} name={`front_${f.key}`} defaultValue={s.fronts[f.key] ?? DEFAULT_FRONT_STATUS[f.key]}>
                    <option value="disponivel">Disponível</option>
                    <option value="em_breve">Em desenvolvimento</option>
                    <option value="oculto">Oculta</option>
                  </select>
                </div>
              ))}
            </div>
          </Section>
          <Section title="Perguntas frequentes" description="Aparecem na página inicial e em Publique conosco.">
            <ListEditor name="faq" defaultValue={faq} addLabel="Adicionar pergunta" columns={[{ key: "q", label: "Pergunta" }, { key: "a", label: "Resposta", type: "textarea" }]} />
          </Section>
          <Section title="SEO e compartilhamento">
            <F label="Título do site" name="seo_title" defaultValue={s.seo_title} />
            <F label="Descrição" name="seo_description" defaultValue={s.seo_description} textarea rows={3} hint="Até 160 caracteres. Aparece no Google e no WhatsApp." />
            <ImageUpload name="og_image_url" label="Imagem de compartilhamento" defaultValue={s.og_image_url} folder="institucional" hint="1200 x 630 px." />
          </Section>
          <Section title="Medição e campanhas" description="As ferramentas só carregam depois que a visitante aceita os cookies.">
            <div className="grid gap-6 md:grid-cols-2">
              <F label="Google Analytics 4 (ID)" name="ga_id" defaultValue={s.ga_id} placeholder="G-XXXXXXXXXX" />
              <F label="Meta Pixel (ID)" name="meta_pixel_id" defaultValue={s.meta_pixel_id} placeholder="000000000000000" />
              <F label="Google Tag Manager (ID)" name="gtm_id" defaultValue={s.gtm_id} placeholder="GTM-XXXXXXX" hint="Opcional. Recebe os eventos da AEON pelo dataLayer." />
              <F label="Google Ads (ID da conta)" name="google_ads_id" defaultValue={s.google_ads_id} placeholder="AW-000000000" />
              <F label="Google Ads (rótulo da conversão de lead)" name="google_ads_label" defaultValue={s.google_ads_label} hint="Enviada só quando um formulário ou diagnóstico é registrado de fato." />
            </div>
          </Section>
        </AdminForm>
      </div>
    </div>
  );
}
