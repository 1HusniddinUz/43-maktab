import * as React from 'react'
import { useTranslation } from 'react-i18next'
import { notifications } from '@mantine/notifications'
import {
  FaPhone,
  FaTelegram,
  FaLocationDot,
  FaPaperPlane,
  FaCircleCheck,
} from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { school } from '@/data/school'

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = React.useState({ name: '', phone: '', subject: '', message: '' })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      notifications.show({
        color: 'red',
        title: t('nav.contact'),
        message: t('pages.contact.errorRequired'),
      })
      return
    }
    // TODO(admin): backend yo'q. Murojaatni Telegram/mailto yoki API ga ulang.
    // Hozircha konsolga chiqariladi.
    console.info('[43-maktab] Yangi murojaat:', form)
    notifications.show({
      color: 'teal',
      icon: <FaCircleCheck />,
      title: t('site.name'),
      message: t('pages.contact.success'),
    })
    setForm({ name: '', phone: '', subject: '', message: '' })
  }

  const inputCls =
    'h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400'

  return (
    <>
      <Seo title={t('pages.contact.title')} description={t('pages.contact.lead')} path="/aloqa" />
      <PageHeader
        title={t('pages.contact.title')}
        lead={t('pages.contact.lead')}
        crumbs={[{ label: t('pages.contact.title') }]}
      />

      <section className="container-site grid gap-10 py-14 lg:grid-cols-[1fr_1.1fr]">
        {/* Aloqa ma'lumotlari */}
        <div className="space-y-4">
          <ContactRow icon={<FaPhone />} label={t('pages.contact.phone')} value={school.phone} href={school.phoneHref} />
          <ContactRow
            icon={<FaTelegram />}
            label={t('pages.contact.telegram')}
            value={school.telegramLabel}
            href={school.telegram}
            external
          />
          <ContactRow
            icon={<FaLocationDot />}
            label={t('pages.contact.address')}
            value={t('pages.contact.addressValue')}
            href={school.map}
            external
          />

          {/* Xarita */}
          <a
            href={school.map}
            target="_blank"
            rel="noreferrer noopener"
            className="group relative block h-56 overflow-hidden rounded-xl border border-border"
          >
            <div className="absolute inset-0 flag-stripe opacity-10" />
            <div className="relative flex h-full flex-col items-center justify-center gap-2 bg-navy-800/90 text-white">
              <FaLocationDot className="size-8 text-gold-400" />
              <p className="font-medium">{t('common.viewOnMap')}</p>
              <p className="text-xs text-navy-200">Yandex Maps · Buxoro</p>
            </div>
          </a>
        </div>

        {/* Forma */}
        <Card>
          <CardContent className="p-6 sm:p-8">
            <h2 className="mb-6 font-serif text-xl font-semibold">
              {t('pages.contact.formTitle')}
            </h2>
            <form onSubmit={submit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t('pages.contact.name')} required>
                  <input
                    className={inputCls}
                    value={form.name}
                    onChange={set('name')}
                    placeholder={t('pages.contact.namePh')}
                    required
                    autoComplete="name"
                  />
                </Field>
                <Field label={t('pages.contact.phoneField')} required>
                  <input
                    className={inputCls}
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="+998 __ ___ __ __"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                  />
                </Field>
              </div>
              <Field label={t('pages.contact.subject')}>
                <input
                  className={inputCls}
                  value={form.subject}
                  onChange={set('subject')}
                  placeholder={t('pages.contact.subjectPh')}
                />
              </Field>
              <Field label={t('pages.contact.message')} required>
                <textarea
                  className={`${inputCls} h-32 resize-y py-2`}
                  value={form.message}
                  onChange={set('message')}
                  placeholder={t('pages.contact.messagePh')}
                  required
                />
              </Field>
              <Button type="submit" variant="gold" size="lg" className="w-full sm:w-auto">
                <FaPaperPlane /> {t('common.send')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    </>
  )
}

function Field({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">
        {label}
        {required && <span className="ml-0.5 text-gold-600">*</span>}
      </span>
      {children}
    </label>
  )
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-gold-500"
    >
      <span className="flex size-11 items-center justify-center rounded-lg bg-gold-500/15 text-gold-600">
        {icon}
      </span>
      <span>
        <span className="block text-xs text-muted-foreground">{label}</span>
        <span className="font-medium">{value}</span>
      </span>
    </a>
  )
}
