import { useEffect, useState } from 'react';

// 保存招聘者模式偏好，并同步到根节点供样式切换。
export function useRecruiterMode() {
  const [enabled, setEnabled] = useState(() => localStorage.getItem('amo-recruiter-mode') === 'true');
  useEffect(() => {
    localStorage.setItem('amo-recruiter-mode', String(enabled));
    document.documentElement.dataset.recruiter = String(enabled);
  }, [enabled]);
  return [enabled, setEnabled] as const;
}
