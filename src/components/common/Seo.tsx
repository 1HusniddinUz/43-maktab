import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'

interface SeoProps {
  title: string
  description?: string
  image?: string
  path?: string
}

export function Seo({ title, description, image = '/images/fasad-1.jpg', path }: SeoProps) {
  const { i18n } = useTranslation()
  const siteName = '43-maktab'
  const fullTitle = title === siteName ? title : `${title} — ${siteName}`
  const url = path ? `${path}` : undefined

  return (
    <Helmet htmlAttributes={{ lang: i18n.resolvedLanguage || 'uz' }}>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content="website" />
      <meta property="og:image" content={image} />
      {url && <meta property="og:url" content={url} />}
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  )
}
