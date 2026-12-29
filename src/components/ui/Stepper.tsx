import { FC } from 'react';

interface StepperProps {
  currentStep: number; // 1-4
}

export const Stepper: FC<StepperProps> = ({ currentStep }) => {
  const steps = [1, 2, 3, 4];
  return (
    <div className="flex justify-center space-x-4 mb-6">
      {steps.map((step) => (
        <div
          key={step}
          className={`stepper-step ${step === currentStep ? 'active' : steps.includes(step + 1) ? 'future' : ''}`}
        >
          <div className="stepper-step active">
            <span className="stepper-step::before"></span>
            <span className="stepper-step-number">{step}</span>
          </div>
        </div>
      ))}
    </div>
  );
};