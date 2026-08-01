import { ArrowRight, Boxes, Cpu, Database, GitBranch, Globe2, Rocket, Search, ShieldCheck, Sparkles, TerminalSquare } from 'lucide-react';
import { useState } from 'react';
import type { Project } from '../data/portfolio';
import { useLanguage } from '../i18n';

const flowIcons = [Database, ShieldCheck, Cpu, Globe2, Rocket, Search];
export function ProjectCard({ project }: { project: Project }) {
  const { language, t } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const [petQuote, setPetQuote] = useState('');
  const flow = project.flow?.[language] ?? [];
  const showPetQuote = () => {
    const quotes = project.quotes[language];
    setPetQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  };
  return <article className={`project-card ${project.accent} ${flipped ? 'is-flipped' : ''}`}>
    <button className="flip-trigger" type="button" aria-pressed={flipped} aria-label={`${project.title[language]} — ${flipped ? t('flipBack') : t('flipHint')}`} onClick={() => setFlipped(value => !value)}>
      <span className="card-face card-front">
        <span className="mission-pet-wrap" onMouseEnter={showPetQuote} onMouseLeave={() => setPetQuote('')}><img className="mission-pet" src={project.pet} alt="" aria-hidden="true"/>{petQuote && <span className="pet-dialogue mission-pet-dialogue">{petQuote}</span>}</span>
        <span className="project-heading"><span><span className="mission-label">{project.mission}</span><strong>{project.title[language]}</strong><small>{project.subtitle[language]}</small></span>{project.accent === 'red' ? <Search/> : project.accent === 'cyan' ? <GitBranch/> : <Boxes/>}</span>
        {flow.length > 0 && <span className="project-flow">{flow.map((step, index) => { const Icon = flowIcons[index] ?? Sparkles; return <span className="flow-wrap" key={step}><span className="flow-node"><Icon/><span>{step}</span></span>{index < flow.length - 1 && <ArrowRight className="flow-arrow"/>}</span>})}</span>}
        {project.terminal && <span className="terminal"><span><TerminalSquare/> {t('rootAgent')}</span>{project.terminal.map(line => <code key={line}>{line}</code>)}</span>}
        <span className="tags">{project.tags[language].map(tag => <span key={tag}>{tag}</span>)}</span>
        <span className="flip-hint">↻ {t('flipHint')}</span>
      </span>
      <span className="card-face card-back">
        <span className="back-kicker">{project.mission} · {t('projectDetail')}</span>
        <strong>{project.title[language]}</strong>
        <span className="back-stack">{project.details[language].map((detail,index)=><span key={detail}><b>0{index+1}</b>{detail}</span>)}</span>
        <span className="flip-hint">↻ {t('flipBack')}</span>
      </span>
    </button>
  </article>;
}
