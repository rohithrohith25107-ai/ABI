import React from 'react';

export const CardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-4">
      <div className="w-full h-44 shimmer rounded-xl"></div>
      <div className="space-y-2">
        <div className="h-6 w-3/4 shimmer rounded"></div>
        <div className="h-4 w-1/2 shimmer rounded"></div>
      </div>
      <div className="flex justify-between items-center pt-2">
        <div className="h-5 w-20 shimmer rounded"></div>
        <div className="h-5 w-16 shimmer rounded"></div>
      </div>
    </div>
  );
};

export const MenuSkeleton: React.FC = () => {
  return (
    <div className="flex gap-4 p-4 bg-white border border-slate-100 rounded-xl">
      <div className="flex-1 space-y-3">
        <div className="h-5 w-1/3 shimmer rounded"></div>
        <div className="h-4 w-2/3 shimmer rounded"></div>
        <div className="h-6 w-20 shimmer rounded mt-2"></div>
      </div>
      <div className="w-24 h-24 shimmer rounded-xl flex-shrink-0"></div>
    </div>
  );
};

export const DetailSkeleton: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="h-64 w-full shimmer rounded-3xl"></div>
      <div className="space-y-2">
        <div className="h-8 w-1/3 shimmer rounded"></div>
        <div className="h-4 w-1/2 shimmer rounded"></div>
      </div>
    </div>
  );
};
