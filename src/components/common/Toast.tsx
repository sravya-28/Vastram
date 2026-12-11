import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function Toast() {
  const { toastMessage } = useStore();
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#291817] text-[#F5EFE5] px-5 py-3.5 shadow-xl border border-[#C5A36B]/45 max-w-sm"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C5A36B] text-[#291817] shrink-0">
            <Check className="h-3 w-3" strokeWidth={2.5} />
          </span>
          <p className="text-xs tracking-wide leading-snug">{toastMessage}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
