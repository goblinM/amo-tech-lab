import { FlaskConical } from 'lucide-react';
import { useLanguage } from '../i18n';
export function Footer() { const {t}=useLanguage(); return <footer><div><FlaskConical/><b>AMO LAB</b></div><p>{t('footer')}</p><a href="#top">{t('back')}</a></footer> }
