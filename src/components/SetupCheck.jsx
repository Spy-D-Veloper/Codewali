import { motion } from 'framer-motion';

const SetupCheck = () => {
  const checks = [
    {
      name: 'Environment Variables',
      check: () => {
        const hasApiKey = import.meta.env.VITE_FIREBASE_API_KEY;
        const isDemo = import.meta.env.VITE_FIREBASE_API_KEY === 'AIzaSyDEMO_KEY_REPLACE_ME';
        return hasApiKey && !isDemo;
      },
      fix: 'Create .env file and add your Firebase credentials'
    },
    {
      name: 'Firebase API Key',
      check: () => {
        const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
        return apiKey && apiKey !== 'AIzaSyDEMO_KEY_REPLACE_ME' && apiKey.length > 10;
      },
      fix: 'Add valid VITE_FIREBASE_API_KEY to .env file'
    },
    {
      name: 'Firebase Project ID',
      check: () => {
        const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
        return projectId && projectId !== 'demo-project';
      },
      fix: 'Add valid VITE_FIREBASE_PROJECT_ID to .env file'
    }
  ];

  const allPassed = checks.every(check => check.check());

  if (allPassed) {
    return null; // Don't show if everything is configured
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed top-0 left-0 right-0 bg-yellow-600 text-black px-4 py-3 z-50 shadow-lg"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚙️</span>
            <div>
              <p className="font-bold">Setup Required</p>
              <p className="text-sm">Firebase configuration needed to continue</p>
            </div>
          </div>
          <a
            href="/QUICK_START.md"
            target="_blank"
            className="bg-black text-yellow-400 px-4 py-2 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
          >
            Setup Guide
          </a>
        </div>
        
        <div className="mt-3 space-y-1">
          {checks.map((check, index) => {
            const passed = check.check();
            return (
              <div key={index} className="flex items-center gap-2 text-sm">
                <span>{passed ? '✅' : '❌'}</span>
                <span className={passed ? 'text-green-900' : 'font-semibold'}>
                  {check.name}
                </span>
                {!passed && <span className="text-gray-700">→ {check.fix}</span>}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default SetupCheck;
