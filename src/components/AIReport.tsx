'use client';

import { motion } from 'framer-motion';
import { AIReport as AIReportType } from '@/types/quiz';

interface AIReportProps {
  report: AIReportType;
}

export default function AIReport({ report }: AIReportProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Summary */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-xl">🤖</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800">AI Assessment Summary</h3>
        </div>
        <p className="text-gray-600 leading-relaxed">{report.summary}</p>
      </div>

      {/* Strongest Areas */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-green-500">💪</span>
          Strongest Areas
        </h3>
        <div className="space-y-3">
          {report.strongestAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200"
            >
              <span className="text-green-500 text-xl">✓</span>
              <div>
                <p className="font-semibold text-green-800">{area.area}</p>
                <p className="text-sm text-green-700">{area.insight}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Weakest Areas - Priority Fix */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-red-500">🎯</span>
          Priority Areas to Improve
        </h3>
        <div className="space-y-4">
          {report.weakestAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border-l-4 ${
                area.priority === 'high'
                  ? 'bg-red-50 border-red-500'
                  : area.priority === 'medium'
                  ? 'bg-orange-50 border-orange-500'
                  : 'bg-yellow-50 border-yellow-500'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <p className="font-semibold text-gray-800">{area.area}</p>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    area.priority === 'high'
                      ? 'bg-red-200 text-red-700'
                      : area.priority === 'medium'
                      ? 'bg-orange-200 text-orange-700'
                      : 'bg-yellow-200 text-yellow-700'
                  }`}
                >
                  {area.priority === 'high' ? 'High Priority' : area.priority === 'medium' ? 'Medium' : 'Low'}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{area.insight}</p>
              <p className="text-sm font-medium text-primary">
                💡 {area.recommendation}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recommended Services */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-secondary">🛠️</span>
          Recommended Services
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          {report.recommendedServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-gradient-to-br from-primary-50 to-white rounded-xl border border-primary-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {service.priority}
                </span>
                <p className="font-semibold text-gray-800">{service.service}</p>
              </div>
              <p className="text-sm text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Action Plan 30-60-90 Days */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span className="text-primary">📅</span>
          Action Plan 30-60-90 Days
        </h3>
        <div className="grid gap-6 md:grid-cols-3">
          {/* 30 Days */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                30
              </div>
              <span className="font-semibold text-gray-700">Hari Pertama</span>
            </div>
            <ul className="space-y-2">
              {report.actionPlan.days30.map((action, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-primary mt-0.5">•</span>
                  {action}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 60 Days */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-white font-bold">
                60
              </div>
              <span className="font-semibold text-gray-700">Hari</span>
            </div>
            <ul className="space-y-2">
              {report.actionPlan.days60.map((action, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-secondary mt-0.5">•</span>
                  {action}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 90 Days */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                90
              </div>
              <span className="font-semibold text-gray-700">Hari</span>
            </div>
            <ul className="space-y-2">
              {report.actionPlan.days90.map((action, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-green-500 mt-0.5">•</span>
                  {action}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
