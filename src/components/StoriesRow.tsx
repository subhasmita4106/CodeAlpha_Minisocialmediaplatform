import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Story } from '../types';

interface StoriesRowProps {
  stories: Story[];
  onStoryView: (id: string) => void;
}

const STORY_IMAGES: Record<string, string> = {
  'your-story': 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7jeStaCqECpwWACanmoioR6OLecTfE26fQP6fu32mt8JUExkp49jnL4Tm7JyLnjjTU8gVlXSpTdIJc14W0MOuz2vT9ghTFZvxqtV0UYTCInH1Fb3IhymQqOP4Ru7RLcGT1WqiQA2yJpthGgcm21AMLeURrAzUNhabDzYY5DzTfpHuUPTxqct3FkHFbQqiZ6roXAFIQcPxXTnDvLX7D69snw0CyfukKBndO9gfy4tlcVziNJ5VR4yFZtjI5z_-ST7Qem63rfzfR8o',
  'elena': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLJ-UnAFGy9O8Km-Jv4aCrC39aAjIQoKVxRl5uALUFAcd4SpswU3eBJXHDSUwK8sC42JqhM7Esf0aA6Pz2lGq04fNBI4B4sprawe7SQ_-LguGFZyp7lKB6jWvXvYZVlX41yTS4TN6NZSfjRw6_q8mJaka3M1GK4E_e9iQ3b_bZCDtm_IBFpMwwfdDpPOjKtUbm7vkxgEukBJ36Fkfogufg2kgGXJo0QuH_2sCSdOJW5yi4X_XaYwF784zDITMWE5BI_JZQ1njDQTM',
  'marcus': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBU7rdRiahHqCSnVdGZErd5aH1FmKosC7po1lv93El_ohZLy3XJEWhw1TpWbki6tRmTnY8PDAR9Si7pNFEdDJwgY6E26AxPqptfGIBA-Jm-m843H4UceuiF9ot6csP8JEQ8vFuYnpnsy5isLFvAD1Zfl4ERWSwDXOGRxeN0GvdUBe3PnuR4hXjOKM6RA7dFF_c0GIt6JLPWirAWANeahGuuOBq-MtN6KTFUCw7je1pt1pqUJekj8_PHLxL7YJd2xOx0lqs_jVXE-Ks',
  'sarah': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuW69zmvPa1hkmLHsmMQ00sSGPTUsVfhpVbXdm16TRM_RbuAuOc6IYw0GNU4xpq3AWbf4tfiqK8yhrnypYDuKSEka09SVVWitzR6JxLhTGRFqYC_BuAXCdlUq3N76mYkpO42GhKv9X3xe5kxIfP12mR-Uojf2WGNJHTQcslsLG65UQZn6yC-0l_9y1uRUrf2Pn6PnX5yYsRR5BCfr6jmugKmmivN6y4tawXDlG0rbJHtDSnSQNkzGopJwsR48TafQnRFVOTVmVJJ4'
};

const STORY_TEXTS: Record<string, string> = {
  'your-story': 'Chasing horizons and fresh perspectives. 🏔️',
  'elena': 'Studio hours. Colors of dynamic harmony! 🎨💫',
  'marcus': 'Finding geometry inside city structures.',
  'sarah': 'Unwinding under natural window lights. ✨🌿'
};

export default function StoriesRow({ stories, onStoryView }: StoriesRowProps) {
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (activeStoryIndex === null) return;

    setProgress(0);
    const interval = 40; // update speed
    const totalDuration = 4000; // 4 seconds
    const step = (interval / totalDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          handleNext();
          return 100;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [activeStoryIndex]);

  const handleOpen = (index: number) => {
    setActiveStoryIndex(index);
    onStoryView(stories[index].id);
  };

  const handleClose = () => {
    setActiveStoryIndex(null);
  };

  const handlePrev = () => {
    if (activeStoryIndex === null) return;
    if (activeStoryIndex > 0) {
      setActiveStoryIndex(activeStoryIndex - 1);
      onStoryView(stories[activeStoryIndex - 1].id);
    } else {
      handleClose();
    }
  };

  const handleNext = () => {
    if (activeStoryIndex === null) return;
    if (activeStoryIndex < stories.length - 1) {
      setActiveStoryIndex(activeStoryIndex + 1);
      onStoryView(stories[activeStoryIndex + 1].id);
    } else {
      handleClose();
    }
  };

  const activeStory = activeStoryIndex !== null ? stories[activeStoryIndex] : null;

  return (
    <>
      <section className="mb-6 overflow-x-auto no-scrollbar flex gap-4 py-2 px-1">
        {stories.map((story, idx) => {
          const isYour = story.isYourStory;
          const hasRing = !story.viewed;

          return (
            <div
              key={story.id}
              onClick={() => handleOpen(idx)}
              className="flex-shrink-0 w-16 group cursor-pointer text-center"
              id={`story-bubble-${story.id}`}
            >
              <div
                className={`w-16 h-16 rounded-full p-[2px] transition-transform duration-200 group-hover:scale-105 active:scale-95 ${
                  isYour
                    ? 'bg-gradient-to-tr from-blue-600 to-green-400'
                    : hasRing
                    ? 'bg-gradient-to-tr from-pink-500 via-purple-500 to-orange-500'
                    : 'bg-gray-200'
                }`}
              >
                <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-gray-50">
                  <img
                    alt={story.name}
                    className="w-full h-full object-cover select-none"
                    src={story.avatar}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <p className="text-center text-[11px] font-medium mt-1 truncate text-gray-800 max-w-[64px]">
                {story.name}
              </p>
            </div>
          );
        })}
      </section>

      {/* Full-Screen Immersive Story View Overlay */}
      <AnimatePresence>
        {activeStoryIndex !== null && activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex flex-col justify-between items-center overflow-hidden"
          >
            {/* Top Controls & Story Progress Bar */}
            <div className="w-full max-w-lg px-4 pt-6 pb-2 z-10 flex flex-col gap-3">
              {/* Progress Bars Container */}
              <div className="flex gap-1 w-full">
                {stories.map((_, idx) => {
                  let fillPercent = 0;
                  if (idx < activeStoryIndex) fillPercent = 100;
                  else if (idx === activeStoryIndex) fillPercent = progress;

                  return (
                    <div key={idx} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white transition-all duration-75 ease-linear rounded-full"
                        style={{ width: `${fillPercent}%` }}
                      ></div>
                    </div>
                  );
                })}
              </div>

              {/* Story Author info */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <img
                    src={activeStory.avatar}
                    alt={activeStory.name}
                    className="w-9 h-9 rounded-full object-cover border border-white/20"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-white text-sm font-semibold">{activeStory.name}</h4>
                    <span className="text-white/60 text-[10px]">Active now</span>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="text-white hover:text-white/80 p-1.5 bg-black/20 hover:bg-black/40 rounded-full transition-colors cursor-pointer"
                  title="Close story"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Main Rich Media Content */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-gray-950">
              <img
                src={STORY_IMAGES[activeStory.id] || activeStory.avatar}
                alt="Story Media"
                className="w-full max-h-screen object-contain pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Tap Left/Right invisible click targets for easy mobile interaction */}
              <div className="absolute inset-y-16 left-0 w-1/4" onClick={handlePrev}></div>
              <div className="absolute inset-y-16 right-0 w-1/4" onClick={handleNext}></div>
            </div>

            {/* Left and Right Desktop Arrow Buttons */}
            <div className="hidden md:flex absolute inset-y-0 w-full max-w-4xl justify-between items-center px-4 pointer-events-none">
              <button
                onClick={handlePrev}
                disabled={activeStoryIndex === 0}
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white pointer-events-auto disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={handleNext}
                disabled={activeStoryIndex === stories.length - 1}
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white pointer-events-auto disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Bottom Captions or Interactions */}
            <div className="w-full max-w-lg z-10 px-6 pb-20 text-center">
              <motion.p
                key={activeStory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white text-base font-medium drop-shadow-md py-4 px-4 bg-black/40 rounded-xl backdrop-blur-sm shadow-sm"
              >
                {STORY_TEXTS[activeStory.id] || 'Viewing story... ✨'}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
