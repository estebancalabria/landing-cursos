export const WHATSAPP_PHONE_RAW = '+5491123907329'
export const WHATSAPP_MESSAGE =
  'Hola, quiero recibir información sobre el curso Vibe Coding Estructurado. ¿Me pueden contar cómo participar?'
export const WEBINAR_MESSAGE = 'Hola, me gustaria inscribirme en el Webinar Gratuito'

const sanitized = WHATSAPP_PHONE_RAW.trim()
const digitsOnly = sanitized.replace(/\D/g, '')
const hasValidPrefix = sanitized.startsWith('+549')
const hasEnoughDigits = digitsOnly.length >= 11

export const WHATSAPP_IS_CONFIGURED = hasValidPrefix && hasEnoughDigits

export const WHATSAPP_LINK = WHATSAPP_IS_CONFIGURED
  ? `https://wa.me/${digitsOnly}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : undefined

export const WEBINAR_WHATSAPP_LINK = WHATSAPP_IS_CONFIGURED
  ? `https://wa.me/${digitsOnly}?text=${encodeURIComponent(WEBINAR_MESSAGE)}`
  : undefined
