import { ArrowRight, MessageSquare } from 'lucide-react';
import { metrics } from '../data/portfolio';
import { EngineerWorkspace } from './EngineerWorkspace';
import { MetricCard } from './MetricCard';
import { useLanguage } from '../i18n';
import { useState } from 'react';
import { heroPetQuotes } from '../data/portfolio';

export function Hero() {
  const { language, t } = useLanguage();
  const [petQuote, setPetQuote] = useState('');
  const showPetQuote = () => {
    const quotes = heroPetQuotes[language];
    setPetQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  };
  return <main id="top"><section className="hero" id="about">
    <div className="hero-copy"><p className="eyebrow">{t('system')}</p><span className="status-inline"><i/> {t('status')}</span>
      <div className="title-wrap"><h1>{t('hello')} <span>{t('name')}</span></h1><span className="pet-dialogue-wrap" onMouseEnter={showPetQuote} onMouseLeave={() => setPetQuote('')}><img className="pet" src="/assets/amo-running.png" alt={language === 'en' ? 'Amo chibi character in an orange hat running' : '戴橙色帽子奔跑的 Amo 卡通角色'} />{petQuote && <span className="pet-dialogue hero-pet-dialogue">{petQuote}</span>}</span></div>
      <h2>{t('role')} <i/> {t('devops')}</h2><h3>{t('builder')}</h3>
      <p className="intro">{t('intro')}</p>
      <div className="metrics">{metrics.map(metric => <MetricCard key={metric.label.en} {...metric}/>)}</div>
      <div className="hero-actions"><a className="primary" href="#projects">{t('explore')} <ArrowRight/></a><a className="secondary" href="mailto:2233965637@qq.com"><MessageSquare/> {t('talk')}</a></div>
    </div><EngineerWorkspace />
  </section></main>;
}
