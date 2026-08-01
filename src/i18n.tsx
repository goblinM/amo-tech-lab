import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Language } from './data/portfolio';

const copy = {
  en: {
    about:'About', experience:'Experience', projects:'Projects', skills:'Skills', open:'Open to Work', recruiter:'Recruiter Mode', download:'Download CV', system:'AMO ENGINEERING SYSTEM', status:'Status: Open to Work', hello:"Hi, I'm", name:'Amo.', role:'Python Developer', devops:'DevOps Engineer', builder:'AI-powered R&D Efficiency Builder', intro:'I build internal platforms, automation tools and AI-powered workflows that help engineering teams deliver software more efficiently.', explore:'Explore My Work', talk:"Let's Talk", terminal:'AMO LAB TERMINAL', live:'LIVE / 01', online:'System Online', workflow:'AI Workflow Active', passing:'Build Passing', missions:'SELECTED MISSIONS', missionTitle:'Projects built to improve engineering delivery.', experienceLog:'EXPERIENCE LOG', experienceTitle:'Shipping systems that help teams move faster.', capability:'CAPABILITY MATRIX', capabilityTitle:'Tools used in real engineering work.', footer:'Build. Automate. Learn. Repeat.', back:'Back to top ↑', rootAgent:'root-cause agent', flipHint:'Click to view project details', flipBack:'Click to return to the workflow', projectDetail:'RESUME PROJECT DETAIL'
  },
  zh: {
    about:'关于我', experience:'工作经历', projects:'项目经历', skills:'核心技能', open:'正在求职', recruiter:'招聘者模式', download:'下载简历', system:'AMO 研发工程系统', status:'状态：正在求职', hello:'你好，我是', name:'Amo。', role:'Python 开发工程师', devops:'DevOps 开发工程师', builder:'AI 驱动的研发效能建设者', intro:'我构建内部平台、自动化工具和 AI 工作流，帮助研发团队更高效、更稳定地交付软件。', explore:'查看项目', talk:'联系我', terminal:'AMO 实验室终端', live:'实时 / 01', online:'系统在线', workflow:'AI 工作流运行中', passing:'构建通过', missions:'精选项目', missionTitle:'用工程系统持续提升研发交付效率。', experienceLog:'工作经历', experienceTitle:'构建真正帮助团队提效的工程系统。', capability:'能力矩阵', capabilityTitle:'来自真实项目与生产实践的技术能力。', footer:'构建、自动化、学习、持续迭代。', back:'返回顶部 ↑', rootAgent:'根因分析 Agent', flipHint:'点击查看简历项目详情', flipBack:'点击返回研发链路', projectDetail:'简历项目详情'
  }
} as const;

type CopyKey = keyof typeof copy.en;
const LanguageContext = createContext<{language:Language;setLanguage:(l:Language)=>void;t:(k:CopyKey)=>string} | null>(null);

export function LanguageProvider({children}:{children:ReactNode}) {
  const [language,setLanguage] = useState<Language>(() => localStorage.getItem('amo-language') === 'zh' ? 'zh' : 'en');
  useEffect(() => { localStorage.setItem('amo-language',language); document.documentElement.lang=language==='zh'?'zh-CN':'en'; },[language]);
  return <LanguageContext.Provider value={{language,setLanguage,t:(key)=>copy[language][key]}}>{children}</LanguageContext.Provider>;
}

export function useLanguage(){ const value=useContext(LanguageContext); if(!value) throw new Error('useLanguage must be used within LanguageProvider'); return value; }
