import { FlaskConical, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../i18n';

type Props = { recruiterMode: boolean; onToggle: () => void };
export function Header({ recruiterMode, onToggle }: Props) {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const navItems = [{id:'about',label:t('about')},{id:'experience',label:t('experience')},{id:'projects',label:t('projects')},{id:'skills',label:t('skills')}];
  return <header className="header">
    <a href="#top" className="brand" aria-label="AMO Engineering Lab home"><FlaskConical /><span><b>AMO</b><small>ENGINEERING LAB</small></span></a>
    <nav className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
      {navItems.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>{item.label}</a>)}
    </nav>
    <div className="header-actions"><span className="availability"><i/> {t('open')}</span><button className="language" onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')} aria-label={language === 'en' ? '切换到中文' : 'Switch to English'}>{language === 'en' ? '中' : 'EN'}</button><button className="mode" aria-label={t('recruiter')} aria-pressed={recruiterMode} onClick={onToggle}><span>{t('recruiter')}</span><i className={recruiterMode ? 'on' : ''}/></button><button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button></div>
  </header>;
}
