import React, { useState } from 'react';

function GuidePage() {
  const [open, setOpen] = useState(null);
  const toggle = (id) => setOpen(prev => prev === id ? null : id);

  return (
    <div>
      <div className="page-header">
        <h2>Guide de configuration email</h2>
        <p>Comment configurer l'envoi d'emails sécurisé avec Gmail</p>
      </div>

      <div className="alert alert-error" style={{ marginBottom: '24px' }}>
        <span>🚫</span>
        <div><strong>Ne jamais utiliser votre mot de passe Gmail normal dans Spring Boot !</strong><br />
        Utilisez un <strong>mot de passe d'application</strong> (16 caractères généré par Google).</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

        <Section icon="🎟️" title="Qu'est-ce qu'un mot de passe d'application ?" open={open === 'what'} onToggle={() => toggle('what')}>
          <p>Un code de <strong>16 caractères</strong> généré par Google, uniquement pour votre application.</p>
          <div style={{ background: 'var(--navy)', color: 'var(--gold-light)', padding: '16px', borderRadius: '10px', fontFamily: 'var(--font-mono)', fontSize: '18px', letterSpacing: '3px', textAlign: 'center', margin: '16px 0' }}>
            xxxx xxxx xxxx xxxx
          </div>
          <ul style={{ paddingLeft: '20px', lineHeight: '2.2' }}>
            <li>Remplace votre vrai mot de passe dans la config Spring Boot</li>
            <li>Donne accès <strong>uniquement</strong> à l'envoi d'emails (pas à la lecture)</li>
            <li>Révocable à tout moment sans changer votre vrai mot de passe</li>
          </ul>
        </Section>

        <Section icon="📱" title="Étape 1 — Activer la double authentification (2FA)" open={open === '2fa'} onToggle={() => toggle('2fa')}>
          <div className="alert alert-warning" style={{ marginBottom: '16px' }}>⚠️ Prérequis obligatoire avant de créer un mot de passe d'application.</div>
          <ol style={{ paddingLeft: '20px', lineHeight: '2.5' }}>
            <li>Allez sur <a href="https://myaccount.google.com" target="_blank" rel="noreferrer" style={{ color: 'var(--navy)', fontWeight: '600' }}>myaccount.google.com</a></li>
            <li>Cliquez sur <strong>Sécurité</strong></li>
            <li>Cliquez sur <strong>Vérification en deux étapes</strong></li>
            <li>Suivez les instructions pour activer</li>
          </ol>
        </Section>

        <Section icon="⚙️" title="Étape 2 — Générer le mot de passe d'application" open={open === 'gen'} onToggle={() => toggle('gen')}>
          <ol style={{ paddingLeft: '20px', lineHeight: '2.5' }}>
            <li>Allez sur <a href="https://myaccount.google.com/apppasswords" target="_blank" rel="noreferrer" style={{ color: 'var(--navy)', fontWeight: '600' }}>myaccount.google.com/apppasswords</a></li>
            <li>Dans le champ, tapez le nom : <strong>CertSender</strong></li>
            <li>Cliquez <strong>Créer</strong></li>
            <li>Copiez le code de 16 caractères <strong>immédiatement</strong> (il ne s'affiche qu'une fois)</li>
            <li>Collez-le dans <code>application.properties</code> :<br />
              <code style={{ background: 'var(--gray-100)', padding: '4px 8px', borderRadius: '6px', fontSize: '13px' }}>spring.mail.password=votrecodede16caracteres</code>
            </li>
          </ol>
          <div className="alert alert-info" style={{ marginTop: '12px' }}>
            💡 Le code s'écrit sans espaces dans application.properties
          </div>
        </Section>

        <Section icon="🍃" title="Configuration Spring Boot complète" open={open === 'spring'} onToggle={() => toggle('spring')}>
          <p style={{ marginBottom: '12px' }}>Voici la configuration exacte à mettre dans <code>application.properties</code> :</p>
          <Code>{`# Gmail SMTP
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=votre-email@gmail.com
spring.mail.password=xxxxxxxxxxxxxxxxxxxx

spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
spring.mail.properties.mail.smtp.starttls.required=true`}</Code>
        </Section>

        <Section icon="📧" title="Utiliser Outlook à la place de Gmail" open={open === 'outlook'} onToggle={() => toggle('outlook')}>
          <Code>{`# Outlook / Microsoft 365
spring.mail.host=smtp.office365.com
spring.mail.port=587
spring.mail.username=votre-email@outlook.com
spring.mail.password=votre-mot-de-passe-application

spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true`}</Code>
          <p style={{ marginTop: '12px' }}>Générez le mot de passe sur : <a href="https://account.microsoft.com/security" target="_blank" rel="noreferrer" style={{ color: 'var(--navy)', fontWeight: '600' }}>account.microsoft.com/security</a> → Options de sécurité avancées → Mots de passe d'application</p>
        </Section>

        <Section icon="🛡️" title="Stocker les identifiants en sécurité" open={open === 'security'} onToggle={() => toggle('security')}>
          <div className="alert alert-error" style={{ marginBottom: '16px' }}>
            🚨 Ne jamais mettre vos vrais identifiants dans un fichier que vous envoyez sur GitHub !
          </div>
          <p style={{ marginBottom: '12px' }}><strong>En développement local :</strong> mettez-les directement dans <code>application.properties</code> (qui est dans <code>.gitignore</code>).</p>
          <p style={{ marginBottom: '12px' }}><strong>En production (Render) :</strong> utilisez les variables d'environnement du dashboard Render — les valeurs ne sont jamais dans votre code.</p>
          <Code>{`# Dans application-prod.properties
# (pas de vrais identifiants ici)
spring.mail.username=\${MAIL_USERNAME}
spring.mail.password=\${MAIL_PASSWORD}

# Les vraies valeurs sont définies dans :
# Render Dashboard → Environment Variables`}</Code>
        </Section>

      </div>
    </div>
  );
}

function Section({ icon, title, open, onToggle, children }) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <button onClick={onToggle} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: '18px 24px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: 'var(--font)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: '600', fontSize: '15px', color: 'var(--navy)' }}>
          <span style={{ fontSize: '20px' }}>{icon}</span>{title}
        </span>
        <span style={{ fontSize: '20px', color: 'var(--gray-400)', transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'none' }}>⌄</span>
      </button>
      {open && (
        <div style={{ padding: '0 24px 24px', borderTop: '1px solid var(--gray-200)', paddingTop: '20px', fontSize: '14px', lineHeight: '1.7' }}>
          {children}
        </div>
      )}
    </div>
  );
}

function Code({ children }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ position: 'relative' }}>
      <pre style={{ background: 'var(--navy)', color: '#a8d8a8', padding: '16px 20px', borderRadius: '10px', fontSize: '13px', fontFamily: 'var(--font-mono)', lineHeight: '1.8', overflow: 'auto', whiteSpace: 'pre-wrap' }}>
        {children}
      </pre>
      <button onClick={() => { navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
        style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'rgba(255,255,255,0.7)', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}>
        {copied ? '✓ Copié' : 'Copier'}
      </button>
    </div>
  );
}

export default GuidePage;
