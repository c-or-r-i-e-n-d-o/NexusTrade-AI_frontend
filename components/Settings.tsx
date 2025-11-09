
import React from 'react';
import { InvestorProfile } from '../types';
import { INVESTOR_PROFILE_DETAILS } from '../constants';
import { useTranslations } from '../lib/i18n';

interface SettingsProps {
  profile: InvestorProfile;
  setProfile: (profile: InvestorProfile) => void;
}

const ProfileCard: React.FC<{
  title: string;
  description: string;
  isSelected: boolean;
  onClick: () => void;
}> = ({ title, description, isSelected, onClick }) => (
  <div
    onClick={onClick}
    className={`p-6 border-2 rounded-lg cursor-pointer transition-all duration-200 h-full ${
      isSelected
        ? 'bg-indigo-600/20 border-indigo-500 scale-105'
        : 'bg-gray-800 border-gray-700 hover:border-indigo-500'
    }`}
  >
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </div>
);

const Settings: React.FC<SettingsProps> = ({ profile, setProfile }) => {
  const t = useTranslations();

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">{t('settings.title')}</h1>
      
      <div className="bg-gray-800 rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-white mb-2">{t('settings.profile.title')}</h2>
        <p className="text-gray-400 mb-6">{t('settings.profile.description')}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.values(InvestorProfile).map((p) => (
            <ProfileCard
              key={p}
              title={t(`investorProfiles.${p}.title`)}
              description={t(`investorProfiles.${p}.description`)}
              isSelected={profile === p}
              onClick={() => setProfile(p)}
            />
          ))}
        </div>
      </div>
      
      <div className="bg-gray-800 rounded-lg shadow-lg p-8 mt-8">
        <h2 className="text-2xl font-semibold text-white mb-2">{t('settings.api.title')}</h2>
        <p className="text-gray-400 mb-4">{t('settings.api.description')}</p>
        <div className="bg-gray-700 p-4 rounded-md">
            <p className="text-green-400 font-mono">{t('settings.api.status')}: {t('settings.api.connected')}</p>
        </div>
      </div>

    </div>
  );
};

export default Settings;
