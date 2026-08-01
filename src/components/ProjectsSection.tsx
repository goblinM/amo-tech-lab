import { projects } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { useLanguage } from '../i18n';

export function ProjectsSection() { const {t}=useLanguage(); return <section className="section projects-section" id="projects"><div className="section-title"><span>{t('missions')}</span><h2>{t('missionTitle')}</h2></div><div className="projects-grid">{projects.map(project => <ProjectCard key={project.mission} project={project}/>)}</div></section> }
