import type { FormEvent } from 'react'
import { profile } from '../content'
import { contactIntro } from '../texts'

/** There is no backend: submitting opens the visitor's mail app with the message filled in. */
function openMail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const body = [data.get('message'), '', `Имя: ${data.get('name')}`, `Email: ${data.get('email')}`, `Телефон: ${data.get('phone')}`].join('\n')
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Запрос с сайта')}&body=${encodeURIComponent(body)}`
}

export function Contacts() {
  return (
    <main className="content">
      <div className="contacts">
        <div className="contacts__head">
          <h2>E-mail:</h2>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <p>{contactIntro}</p>
        <form onSubmit={openMail}>
          <input name="name" placeholder="Имя *" aria-label="Имя" required />
          <input name="email" type="email" placeholder="Email *" aria-label="Email" required />
          <input name="phone" type="tel" placeholder="Телефон" aria-label="Телефон" />
          <textarea name="message" placeholder="Сообщение" aria-label="Сообщение" />
          <button type="submit">Отправить</button>
        </form>
      </div>
    </main>
  )
}
