'use client';

import { useState, useEffect, useRef } from 'react';
import { CheckCircle, Loader, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const allLogs = [
  { message: 'Initiating build process...', status: 'success' },
  { message: 'Verifying user plan: Apex...', status: 'success' },
  { message: 'Allocating build resources...', status: 'success' },
  { message: 'Generating database schema...', status: 'loading' },
  { message: 'Database schema generated successfully.', status: 'success' },
  { message: 'Setting up authentication module...', status: 'loading' },
  { message: 'Authentication module configured.', status: 'success' },
  { message: 'Generating homepage...', status: 'loading' },
  { message: 'Homepage UI components created.', status: 'success' },
  { message: 'Generating pricing page...', status: 'loading' },
  { message: 'Pricing page UI created.', status: 'success' },
  { message: 'Generating dashboard...', status: 'loading' },
  { message: 'Dashboard layout and widgets created.', status: 'success' },
  { message: 'Connecting components to database...', status: 'loading' },
  { message: 'Data bindings established.', status: 'success' },
  { message: 'Optimizing assets...', status: 'loading' },
  { message: 'Assets optimized.', status: 'success' },
  { message: 'Finalizing build...', status: 'loading' },
  { message: 'Build successful. Preparing for preview.', status: 'success' },
];

export default function BuildLogs() {
  const [logs, setLogs] = useState<{ message: string; status: string }[]>([]);
  const logsContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logsContainerRef.current) {
      logsContainerRef.current.scrollTop = logsContainerRef.current.scrollHeight;
    }
  }, [logs]);

  useEffect(() => {
    let logIndex = 0;
    const interval = setInterval(() => {
      if (logIndex < allLogs.length) {
        setLogs(prevLogs => {
          const newLogs = [...prevLogs];
          const currentLog = allLogs[logIndex];
          const previousLog = newLogs[newLogs.length - 1];
          
          if (logIndex > 0 && previousLog?.status === 'loading') {
            const completedLog = allLogs[logIndex-1];
            if(completedLog) {
              newLogs[newLogs.length - 1] = completedLog;
            }
          }
          
          if(currentLog) {
            newLogs.push(currentLog);
          }

          return newLogs;
        });
        logIndex++;
      } else {
        clearInterval(interval);
        setLogs(prevLogs => {
            const newLogs = [...prevLogs];
            const lastEntry = allLogs[allLogs.length -1];
            const previousLog = newLogs[newLogs.length - 1];
            if (previousLog?.status === 'loading' && lastEntry) {
                 newLogs[newLogs.length - 1] = lastEntry;
            }
            return newLogs;
        })
      }
    }, 700);

    return () => clearInterval(interval);
  }, []);

  const getIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'loading':
        return <Loader className="h-4 w-4 text-accent animate-spin" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return null;
    }
  };

  return (
    <div ref={logsContainerRef} className="font-code text-xs text-muted-foreground space-y-2 h-full overflow-y-auto">
      {logs.map((log, index) => (
        log && ( 
          <div key={index} className="flex items-center gap-2">
            {getIcon(log.status)}
            <span className={cn(log.status === 'loading' && 'text-accent')}>{log.message}</span>
          </div>
        )
      ))}
    </div>
  );
}
