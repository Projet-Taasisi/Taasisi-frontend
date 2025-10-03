import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { useNotifications } from './NotificationContext';

interface ErrorContextType {
  handleError: (error: Error | string, context?: string) => void;
  clearErrors: () => void;
  retryAction: (action: () => Promise<void> | void, maxRetries?: number) => Promise<void>;
}

const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

interface ErrorProviderProps {
  children: ReactNode;
}

export const ErrorProvider: React.FC<ErrorProviderProps> = ({ children }) => {
  const { addNotification } = useNotifications();
  const [retryCount, setRetryCount] = useState<Record<string, number>>({});

  const handleError = useCallback((error: Error | string, context?: string) => {
    const errorMessage = typeof error === 'string' ? error : error.message;
    const errorTitle = context || 'Erreur';
    
    // Log error for debugging
    console.error(`[${errorTitle}]:`, error);
    
    // Show user-friendly notification
    addNotification({
      type: 'error',
      title: errorTitle,
      message: errorMessage,
      duration: 0 // Persist error notifications
    });
  }, [addNotification]);

  const clearErrors = useCallback(() => {
    setRetryCount({});
  }, []);

  const retryAction = useCallback(async (
    action: () => Promise<void> | void,
    maxRetries: number = 3
  ) => {
    const actionKey = action.toString();
    const currentRetries = retryCount[actionKey] || 0;

    if (currentRetries >= maxRetries) {
      addNotification({
        type: 'error',
        title: 'Échec après plusieurs tentatives',
        message: `L'opération a échoué après ${maxRetries} tentatives.`
      });
      return;
    }

    try {
      await action();
      // Reset retry count on success
      setRetryCount(prev => ({ ...prev, [actionKey]: 0 }));
    } catch (error) {
      const newRetryCount = currentRetries + 1;
      setRetryCount(prev => ({ ...prev, [actionKey]: newRetryCount }));

      if (newRetryCount < maxRetries) {
        addNotification({
          type: 'warning',
          title: 'Nouvelle tentative',
          message: `Tentative ${newRetryCount}/${maxRetries}...`
        });
        
        // Retry with exponential backoff
        setTimeout(() => {
          retryAction(action, maxRetries);
        }, Math.pow(2, newRetryCount) * 1000);
      } else {
        handleError(error as Error, 'Échec de l\'opération');
      }
    }
  }, [retryCount, handleError, addNotification]);

  return (
    <ErrorContext.Provider
      value={{
        handleError,
        clearErrors,
        retryAction,
      }}
    >
      {children}
    </ErrorContext.Provider>
  );
};

export const useErrorHandler = () => {
  const context = useContext(ErrorContext);
  if (context === undefined) {
    throw new Error('useErrorHandler must be used within an ErrorProvider');
  }
  return context;
};
