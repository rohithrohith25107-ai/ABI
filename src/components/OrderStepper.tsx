import React from 'react';
import { OrderStatus } from '../types';
import { ClipboardList, CheckSquare, ChefHat, Bike, CheckCircle } from 'lucide-react';

interface OrderStepperProps {
  currentStatus: OrderStatus;
}

const steps: { label: OrderStatus; icon: any; description: string }[] = [
  { label: 'Placed', icon: ClipboardList, description: 'Order received' },
  { label: 'Confirmed', icon: CheckSquare, description: 'Accepted by partner' },
  { label: 'Preparing', icon: ChefHat, description: 'In the kitchen' },
  { label: 'Out for Delivery', icon: Bike, description: 'On the road' },
  { label: 'Delivered', icon: CheckCircle, description: 'Delivered' }
];

export const OrderStepper: React.FC<OrderStepperProps> = ({ currentStatus }) => {
  const currentStepIndex = steps.findIndex(step => step.label === currentStatus);

  return (
    <div className="w-full py-4">
      {/* Desktop Stepper */}
      <div className="hidden md:flex items-center justify-between relative">
        {/* Line Connector */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0"></div>
        <div 
          className="absolute top-1/2 left-0 h-1 bg-brand-500 -translate-y-1/2 z-0 transition-all duration-500 ease-in-out"
          style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
        ></div>

        {steps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index < currentStepIndex;
          const isActive = index === currentStepIndex;
          const isPending = index > currentStepIndex;

          return (
            <div key={step.label} className="flex flex-col items-center z-10 w-1/5 relative">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                isCompleted 
                  ? 'bg-brand-500 border-brand-500 text-white shadow-md shadow-brand-500/20' 
                  : isActive 
                    ? 'bg-white border-brand-600 text-brand-600 scale-110 ring-4 ring-brand-100'
                    : 'bg-slate-100 border-slate-200 text-slate-400'
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-semibold mt-3 ${isActive ? 'text-brand-600 font-bold' : isCompleted ? 'text-slate-800' : 'text-slate-400'}`}>
                {step.label}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5 text-center px-1">
                {step.description}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile Stepper (Vertical) */}
      <div className="md:hidden space-y-6 relative pl-8 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
        {/* Active Line Connector */}
        <div 
          className="absolute left-4 top-2 bg-brand-500 w-0.5 transition-all duration-500 ease-in-out"
          style={{ 
            height: `calc(${(currentStepIndex / (steps.length - 1)) * 100}% - 4px)` 
          }}
        ></div>

        {steps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index < currentStepIndex;
          const isActive = index === currentStepIndex;

          return (
            <div key={step.label} className="relative flex items-start">
              {/* Stepper Dot */}
              <div className={`absolute -left-8 w-8.5 h-8.5 rounded-full flex items-center justify-center border-2 transition-all duration-300 -translate-x-1.5 ${
                isCompleted 
                  ? 'bg-brand-500 border-brand-500 text-white' 
                  : isActive 
                    ? 'bg-white border-brand-600 text-brand-600 ring-4 ring-brand-100'
                    : 'bg-slate-100 border-slate-200 text-slate-400'
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="ml-4">
                <h4 className={`text-sm font-semibold leading-none ${isActive ? 'text-brand-600 font-bold' : 'text-slate-800'}`}>
                  {step.label}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
