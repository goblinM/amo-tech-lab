import { Activity, CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n';

export function EngineerWorkspace() {
  const { t } = useLanguage();
  return <div className="workspace" aria-label="AI engineering workstation illustration">
    <div className="workspace-top"><span><i/> {t('terminal')}</span><span className="profile-zone"><button className="profile-trigger" aria-describedby="system-profile">Who am I?</button><span className="system-profile" id="system-profile" role="tooltip"><strong>SYSTEM PROFILE</strong><span><b>Name</b><em>Amo</em></span><span><b>Role</b><em>Python / DevOps / AI Efficiency Engineer</em></span><span><b>Experience</b><em>6 Years</em></span><span><b>Location</b><em>Shenzhen / Remote</em></span><span><b>Current Mission</b><em>Building smarter engineering workflows</em></span><span><b>Status</b><em>Open to Work</em></span></span></span></div>
    <img src="/assets/ai-workbench.png" alt="Long-haired engineer seen from behind working with a white AI robot at a coding workstation" />
    <div className="workspace-labels"><span><Activity/> {t('online')}</span><span><Sparkles/> {t('workflow')}</span><span><CheckCircle2/> {t('passing')}</span></div>
  </div>;
}
