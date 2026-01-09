import { useState, useEffect, useCallback, useRef } from 'react';
import { DiaryEntry, AppStatus } from '../types';
import { saveEntry, getAllEntries } from '../services/db';
import { generateDiaryEntry } from '../services/geminiService';

export const useDiary = () => {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [status, setStatus] = useState<AppStatus>(AppStatus.LOADING);
  const [progress, setProgress] = useState<string>("");

  // Refs to access latest state inside intervals without re-triggering effects
  const entriesRef = useRef<DiaryEntry[]>([]);
  const statusRef = useRef<AppStatus>(AppStatus.LOADING);

  useEffect(() => { entriesRef.current = entries; }, [entries]);
  useEffect(() => { statusRef.current = status; }, [status]);

  // Helper to ensure consistent Local Date Strings (YYYY-MM-DD) avoiding UTC shifts
  const getLocalDateStr = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const initializeDiary = useCallback(async () => {
    try {
      const now = new Date();
      const currentYear = now.getFullYear(); 
      // Start from Jan 1st of current year (Local time)
      const startDate = new Date(currentYear, 0, 1); 
      
      // Clean date objects for diff calculation
      const nowClean = new Date(currentYear, now.getMonth(), now.getDate());
      const startClean = new Date(currentYear, 0, 1);
      const dayDiff = Math.floor((nowClean.getTime() - startClean.getTime()) / (1000 * 60 * 60 * 24));
      const todayStr = getLocalDateStr(now);

      // 1. Load existing from IndexedDB
      let currentEntries = await getAllEntries();
      
      // Optimization: Set for O(1) lookup
      const existingIds = new Set(currentEntries.map(e => e.id));
      
      // 2. Prepare for Backfilling
      let lastContentContext = "";
      
      // Sort existing to maintain context order
      currentEntries.sort((a, b) => a.id.localeCompare(b.id));
      if (currentEntries.length > 0) {
        lastContentContext = currentEntries[currentEntries.length - 1].content;
      }

      // 3. Iterate through all days from Jan 1 to Today
      const updatedEntries = [...currentEntries];

      for (let i = 0; i <= dayDiff; i++) {
          const d = new Date(startDate);
          d.setDate(startDate.getDate() + i);
          
          // Strict Scheduler Rule: Entry time is 00:01:00
          d.setHours(0, 1, 0, 0);

          const dateStr = getLocalDateStr(d);
          const isTargetDateToday = dateStr === todayStr;

          // SCHEDULER CHECK: If it's today, only proceed if time is >= 00:01
          if (isTargetDateToday) {
            const currentTime = new Date();
            if (currentTime.getHours() === 0 && currentTime.getMinutes() < 1) {
                // It is today, but not yet 00:01. Do not generate/show today's entry yet.
                continue;
            }
          }

          // CHECK PERSISTENCE: If entry exists, use it. Do NOT regenerate.
          if (existingIds.has(dateStr)) {
              const existing = updatedEntries.find(e => e.id === dateStr);
              if (existing) {
                lastContentContext = existing.content;
                // Fix 'isToday' flag in memory if it's stale
                if (existing.isToday !== isTargetDateToday) {
                    existing.isToday = isTargetDateToday;
                    saveEntry(existing); 
                }
              }
              continue;
          }

          // If missing, generate (Backfill or Today's new entry)
          setStatus(AppStatus.RECOVERING);
          setProgress(`Writing Entry: ${dateStr}...`);
          
          // Small delay to prevent API rate limits during bulk recovery
          if (i > 0) await new Promise(r => setTimeout(r, 1000));

          const generated = await generateDiaryEntry(dateStr, lastContentContext);
          
          const newEntry: DiaryEntry = {
              id: dateStr,
              timestamp: d.getTime(),
              content: generated.content || "Data corrupted.",
              mood: generated.mood || "Unknown",
              isToday: isTargetDateToday,
              groundingUrls: generated.groundingUrls,
              pageNumber: i + 1 
          };

          // SAVE TO DB IMMEDIATELY
          await saveEntry(newEntry);
          updatedEntries.push(newEntry);
          lastContentContext = newEntry.content;
          
          // Update state to show progress
          setEntries([...updatedEntries].sort((a, b) => a.id.localeCompare(b.id)));
      }

      // Final sort and set
      setEntries([...updatedEntries].sort((a, b) => a.id.localeCompare(b.id)));
      setStatus(AppStatus.READY);

    } catch (error) {
      console.error("Failed to initialize diary:", error);
      setStatus(AppStatus.ERROR);
    }
  }, []);

  // Initial load
  useEffect(() => {
    initializeDiary();
  }, [initializeDiary]);

  // Scheduler: Check regularly for 00:01 trigger or date change
  useEffect(() => {
    const schedulerInterval = setInterval(() => {
      const now = new Date();
      // If it is NOT yet 00:01, do nothing.
      if (now.getHours() === 0 && now.getMinutes() < 1) return;

      const todayStr = getLocalDateStr(now);
      const currentEntries = entriesRef.current;
      const currentStatus = statusRef.current;
      
      const hasToday = currentEntries.some(e => e.id === todayStr);
      
      // If we are READY (not currently generating) and today is missing (and it's past 00:01), trigger update
      if (!hasToday && currentStatus === AppStatus.READY) {
        console.log(`Scheduler: It is past 00:01. Triggering generation for ${todayStr}`);
        initializeDiary();
      }
      
    }, 30000); // Check every 30 seconds

    return () => clearInterval(schedulerInterval);
  }, [initializeDiary]);

  return { entries, status, progress };
};