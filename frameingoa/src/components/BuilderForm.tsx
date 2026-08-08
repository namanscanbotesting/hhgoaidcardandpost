import React from 'react';
import type { BuilderInfo } from '../types';

interface BuilderFormProps {
  builderInfo: BuilderInfo;
  onInfoChange: (info: BuilderInfo) => void;
}

export const BuilderForm: React.FC<BuilderFormProps> = ({
  builderInfo,
  onInfoChange,
}) => {
  return (
    <div className="space-y-4 mb-6">
      <div>
        <label htmlFor="builder-name" className="block text-sm font-medium text-gray-300 mb-2">
          Your Name
        </label>
        <input
          id="builder-name"
          type="text"
          value={builderInfo.name}
          onChange={(e) => onInfoChange({ ...builderInfo, name: e.target.value })}
          placeholder="e.g., Alex Chen"
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-hh-teal focus:ring-1 focus:ring-hh-teal transition-colors"
          maxLength={50}
        />
      </div>

      <div>
        <label htmlFor="builder-stack" className="block text-sm font-medium text-gray-300 mb-2">
          Stack / Role
        </label>
        <input
          id="builder-stack"
          type="text"
          value={builderInfo.stack}
          onChange={(e) => onInfoChange({ ...builderInfo, stack: e.target.value })}
          placeholder="e.g., Fullstack, AI, Frontend, DevOps"
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-hh-teal focus:ring-1 focus:ring-hh-teal transition-colors"
          maxLength={30}
        />
        <p className="mt-1 text-xs text-gray-500">
          This will generate your builder title automatically
        </p>
      </div>

      {builderInfo.generatedTitle && (
        <div className="p-3 bg-hh-teal/10 border border-hh-teal/30 rounded-lg">
          <div className="text-xs text-hh-teal uppercase tracking-wider mb-1">Your Builder Title</div>
          <div className="text-white font-bold">{builderInfo.generatedTitle}</div>
        </div>
      )}
    </div>
  );
};
