import { LEGAL, LEGAL_CONTACT } from '@/lib/brand'
import { Block } from './ui'

export default function LegalContact() {
  return (
    <Block id="legal-contact" title="Contact">
      <div className="cg-card mx-auto mt-10 max-w-xl">
        <p className="cg-card-title">{LEGAL.company}</p>
        <p className="cg-body-md">
          <a href={`mailto:${LEGAL_CONTACT.email}`} className="cg-link">{LEGAL_CONTACT.email}</a>
        </p>
        <p className="cg-body-md mt-3">
          <a href={`tel:${LEGAL_CONTACT.tel}`} className="cg-link">{LEGAL_CONTACT.phone}</a>
        </p>
      </div>
    </Block>
  )
}
