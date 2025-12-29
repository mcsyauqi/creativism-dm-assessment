"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import {
  BookingFormData,
  INDUSTRIES,
  EMPLOYEE_COUNTS,
  BUDGET_RANGES,
  CHALLENGES,
  GOALS,
} from "@/types/booking";
import { bookingFormSchema } from "@/lib/validation";

interface QualificationFormProps {
  onSubmit: (data: BookingFormData) => void;
  onBack: () => void;
}

const formVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: { duration: 0.3 },
  },
};

export default function QualificationForm({
  onSubmit,
  onBack,
}: QualificationFormProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    mode: "onChange",
    defaultValues: {
      challenges: [],
      goals: [],
    },
  });

  const challenges = watch("challenges") || [];
  const goals = watch("goals") || [];

  const toggleChallenge = (value: string) => {
    const current = challenges;
    const updated = current.includes(value)
      ? current.filter((c) => c !== value)
      : [...current, value];
    setValue("challenges", updated, { shouldValidate: true });
  };

  const toggleGoal = (value: string) => {
    const current = goals;
    const updated = current.includes(value)
      ? current.filter((g) => g !== value)
      : [...current, value];
    setValue("goals", updated, { shouldValidate: true });
  };

  const nextStep = async () => {
    let fieldsToValidate: (keyof BookingFormData)[] = [];

    if (step === 1) {
      fieldsToValidate = ["name", "email", "whatsapp"];
    } else if (step === 2) {
      fieldsToValidate = ["company", "industry", "employees", "budget"];
    }

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const onFormSubmit = (data: BookingFormData) => {
    onSubmit(data);
  };

  const progress = (step / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <button
            onClick={prevStep}
            className="absolute left-4 top-4 md:left-8 md:top-8 p-2 text-gray-600 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Ceritakan Tentang Bisnis Anda
          </h1>
          <p className="text-gray-600">
            Step {step} dari {totalSteps}
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Form Card */}
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <form onSubmit={handleSubmit(onFormSubmit)}>
            <AnimatePresence mode="wait">
              {/* Step 1: Personal Info */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  variants={formVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-6"
                >
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Informasi Kontak
                  </h2>

                  <div>
                    <label className="label-text">
                      Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register("name")}
                      type="text"
                      placeholder="Masukkan nama lengkap Anda"
                      className={`input-field ${errors.name ? "input-error" : ""}`}
                    />
                    {errors.name && (
                      <p className="error-text">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="label-text">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="email@perusahaan.com"
                      className={`input-field ${errors.email ? "input-error" : ""}`}
                    />
                    {errors.email && (
                      <p className="error-text">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="label-text">
                      No. WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register("whatsapp")}
                      type="tel"
                      placeholder="08123456789"
                      className={`input-field ${errors.whatsapp ? "input-error" : ""}`}
                    />
                    {errors.whatsapp && (
                      <p className="error-text">{errors.whatsapp.message}</p>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Company Info */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  variants={formVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-6"
                >
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Informasi Perusahaan
                  </h2>

                  <div>
                    <label className="label-text">
                      Nama Perusahaan <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register("company")}
                      type="text"
                      placeholder="PT/CV Nama Perusahaan"
                      className={`input-field ${errors.company ? "input-error" : ""}`}
                    />
                    {errors.company && (
                      <p className="error-text">{errors.company.message}</p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="label-text">Website (opsional)</label>
                      <input
                        {...register("website")}
                        type="url"
                        placeholder="https://website.com"
                        className={`input-field ${errors.website ? "input-error" : ""}`}
                      />
                      {errors.website && (
                        <p className="error-text">{errors.website.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="label-text">Instagram (opsional)</label>
                      <input
                        {...register("instagram")}
                        type="text"
                        placeholder="@username"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label-text">
                      Industri <span className="text-red-500">*</span>
                    </label>
                    <select
                      {...register("industry")}
                      className={`input-field ${errors.industry ? "input-error" : ""}`}
                    >
                      <option value="">Pilih industri</option>
                      {INDUSTRIES.map((industry) => (
                        <option key={industry} value={industry}>
                          {industry}
                        </option>
                      ))}
                    </select>
                    {errors.industry && (
                      <p className="error-text">{errors.industry.message}</p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="label-text">
                        Jumlah Karyawan <span className="text-red-500">*</span>
                      </label>
                      <select
                        {...register("employees")}
                        className={`input-field ${errors.employees ? "input-error" : ""}`}
                      >
                        <option value="">Pilih jumlah</option>
                        {EMPLOYEE_COUNTS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {errors.employees && (
                        <p className="error-text">{errors.employees.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="label-text">
                        Budget Digital Marketing/bulan{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <select
                        {...register("budget")}
                        className={`input-field ${errors.budget ? "input-error" : ""}`}
                      >
                        <option value="">Pilih range budget</option>
                        {BUDGET_RANGES.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p className="error-text">{errors.budget.message}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Challenges & Goals */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  variants={formVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">
                      Tantangan Utama
                    </h2>
                    <p className="text-gray-600 text-sm mb-4">
                      Pilih satu atau lebih tantangan yang Anda hadapi
                    </p>
                    {errors.challenges && (
                      <p className="error-text mb-2">
                        {errors.challenges.message}
                      </p>
                    )}

                    <div className="grid md:grid-cols-2 gap-3">
                      {CHALLENGES.map((challenge) => (
                        <button
                          key={challenge.value}
                          type="button"
                          onClick={() => toggleChallenge(challenge.value)}
                          className={`p-4 rounded-lg border-2 text-left transition-all duration-200 flex items-center gap-3 ${
                            challenges.includes(challenge.value)
                              ? "border-primary bg-primary-50 text-primary"
                              : "border-gray-200 hover:border-primary-200"
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center ${
                              challenges.includes(challenge.value)
                                ? "bg-primary"
                                : "border-2 border-gray-300"
                            }`}
                          >
                            {challenges.includes(challenge.value) && (
                              <Check className="w-3 h-3 text-white" />
                            )}
                          </div>
                          <span className="text-sm font-medium">
                            {challenge.label}
                          </span>
                        </button>
                      ))}
                    </div>

                    {challenges.includes("other") && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-3"
                      >
                        <input
                          {...register("challengeOther")}
                          type="text"
                          placeholder="Jelaskan tantangan lainnya..."
                          className="input-field"
                        />
                      </motion.div>
                    )}
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">
                      Goals Anda
                    </h2>
                    <p className="text-gray-600 text-sm mb-4">
                      Apa yang ingin Anda capai?
                    </p>
                    {errors.goals && (
                      <p className="error-text mb-2">{errors.goals.message}</p>
                    )}

                    <div className="grid md:grid-cols-2 gap-3">
                      {GOALS.map((goal) => (
                        <button
                          key={goal.value}
                          type="button"
                          onClick={() => toggleGoal(goal.value)}
                          className={`p-4 rounded-lg border-2 text-left transition-all duration-200 flex items-center gap-3 ${
                            goals.includes(goal.value)
                              ? "border-primary bg-primary-50 text-primary"
                              : "border-gray-200 hover:border-primary-200"
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center ${
                              goals.includes(goal.value)
                                ? "bg-primary"
                                : "border-2 border-gray-300"
                            }`}
                          >
                            {goals.includes(goal.value) && (
                              <Check className="w-3 h-3 text-white" />
                            )}
                          </div>
                          <span className="text-sm font-medium">
                            {goal.label}
                          </span>
                        </button>
                      ))}
                    </div>

                    {goals.includes("other") && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-3"
                      >
                        <input
                          {...register("goalOther")}
                          type="text"
                          placeholder="Jelaskan goals lainnya..."
                          className="input-field"
                        />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={prevStep}
                className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary flex items-center gap-2"
                >
                  <span>Lanjutkan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn-primary flex items-center gap-2"
                >
                  <span>Pilih Jadwal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
