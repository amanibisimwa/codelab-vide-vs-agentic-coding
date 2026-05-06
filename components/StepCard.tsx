"use client";

import React from 'react';
import { motion } from 'motion/react';

export const StepCard = ({ 
  number, 
  title, 
  icon: Icon, 
  children 
}: { 
  number: number; 
  title: string; 
  icon: React.ElementType; 
  children: React.ReactNode 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="w-full"
    >
      <div className="bg-[#161B22] rounded-[8px] border border-[#30363D] overflow-hidden relative">
        <div className="p-6 md:p-8">
          <div className="flex items-start md:items-center gap-4 mb-6 relative">
            <div className="flex-shrink-0 w-10 h-10 bg-[rgba(88,166,255,0.05)] text-[#58A6FF] rounded-[6px] flex items-center justify-center font-mono font-bold text-[14px] border border-[rgba(88,166,255,0.2)]">
              0{number}
            </div>
            <h2 className="text-[18px] md:text-[20px] font-bold text-[#fff] leading-tight flex-1 tracking-[-0.5px]">
              {title}
            </h2>
            <div className="hidden md:flex flex-shrink-0 w-10 h-10 items-center justify-center text-[#8B949E]">
              <Icon size={20} />
            </div>
          </div>
          
          <div className="text-[13px] md:text-[14px] text-[#C9D1D9] leading-[1.6] space-y-4 prose-a:text-[#58A6FF] prose-a:no-underline hover:prose-a:underline prose-strong:text-[#fff] prose-strong:font-semibold">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
