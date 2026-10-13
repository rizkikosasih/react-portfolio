import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { contactData } from '@/data'
import { Button } from '@/components/ui'

import EmailIcon from '@/assets/icons/email.svg?react'
import GithubIcon from '@/assets/icons/github.svg?react'
import LinkedInIcon from '@/assets/icons/linkedin.svg?react'
import WhatsappIcon from '@/assets/icons/whatsapp.svg?react'

interface SocialLinkItem {
  label: string
  value: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const ContactCard = ({ item }: { item: SocialLinkItem }) => {
  const Icon = item.icon

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      className="group bg-card border-border hover:border-foreground/30 flex flex-col items-center justify-center rounded-2xl border p-5 text-center shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm"
    >
      <div className="bg-muted/70 group-hover:bg-accent mb-3 flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-150">
        <Icon className="text-foreground h-6 w-6 transition-transform duration-150 group-hover:scale-105" />
      </div>

      <h3 className="text-foreground text-sm font-bold tracking-tight">
        {item.label}
      </h3>

      <p className="text-muted-foreground mt-1 text-xs font-semibold">
        {item.value}
      </p>
    </a>
  )
}

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText(contactData.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [])

  const whatsappUrl = contactData.whatsapp.startsWith('http')
    ? contactData.whatsapp
    : `https://wa.me/${contactData.whatsapp}`

  const socialLinks: SocialLinkItem[] = [
    {
      label: 'Email',
      value: contactData.email,
      href: `mailto:${contactData.email}`,
      icon: EmailIcon,
    },
    {
      label: 'LinkedIn',
      value: 'Profil Karier',
      href: contactData.linkedin,
      icon: LinkedInIcon,
    },
    {
      label: 'GitHub',
      value: 'Repositori Kode',
      href: contactData.github,
      icon: GithubIcon,
    },
    {
      label: 'WhatsApp',
      value: 'Kontak Langsung',
      href: whatsappUrl,
      icon: WhatsappIcon,
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      viewport={{ once: true }}
      className="border-border bg-card/60 rounded-2xl border p-8 text-center shadow-xs sm:p-12 md:p-16"
    >
      <h2 className="text-foreground mb-3 text-3xl font-extrabold tracking-tighter sm:text-4xl">
        Mari Bekerja Sama
      </h2>

      <p className="text-muted-foreground mx-auto mb-8 max-w-xl text-sm leading-relaxed font-normal sm:text-base">
        Tertarik bekerja sama, memiliki peluang kerja baru, atau sekadar ingin
        berdiskusi seputar pengembangan backend dan web? Silakan hubungi saya
        melalui kontak di bawah.
      </p>

      <div className="mb-10 flex justify-center">
        <Button
          onClick={handleCopyEmail}
          variant="outline"
          className="border-border bg-card text-foreground hover:bg-muted/70 rounded-full border px-5 text-xs font-semibold shadow-xs transition-colors duration-150"
        >
          {copied ? (
            <Check className="mr-2 h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Copy className="text-muted-foreground mr-2 h-4 w-4" />
          )}
          {copied ? 'Surel Berhasil Disalin' : 'Salin Alamat Surel'}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {socialLinks.map((link) => (
          <ContactCard key={link.label} item={link} />
        ))}
      </div>
    </motion.div>
  )
}

export default Contact
