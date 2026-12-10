import { AdminForm, F, ImageUpload, ListEditor, Section } from "@/components/admin/ui";
import { saveSettings } from "@/lib/admin/actions";
import { requireStaff } from "@/lib/admin/auth";
import { FAQ } from "@/lib/content";
import { DEFAULT_SETTINGS } from "@/lib/defaults";
import type { Settings } from "@/lib/types";

export default async function Configuracoes() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("site_settings").select("data").eq("id", 1).maybeSingle();
  const s: Settings = { ...DEFAULT_SETTINGS, ...((data?.data as Partial<Settings>) ?? {}) };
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
            <F label="Texto sobre a fundadora" name="founder_bio" defaultValue={s.founder_bio} textarea rows={7} hint="Separe parágrafos com uma linha em branco. Se vazio, o site usa um texto curto padrão." />
            <ImageUpload name="founder_photo_url" label="Foto profissional da fundadora" defaultValue={s.founder_photo_url} folder="institucional" />
            <ImageUpload name="hero_image_url" label="Fotografia da primeira dobra (página inicial)" defaultValue={s.hero_image_url} folder="institucional" hint="Vertical, 4:5." />
            <div className="grid gap-6 md:grid-cols-2">
              <F label="Razão social" name="legal_name" defaultValue={s.legal_name} />
              <F label="CNPJ" name="cnpj" defaultValue={s.cnpj} />
            </div>
            <input type="hidden" name="company_name" value={s.company_name} />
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
            </div>
          </Section>
        </AdminForm>
      </div>
    </div>
  );
}
