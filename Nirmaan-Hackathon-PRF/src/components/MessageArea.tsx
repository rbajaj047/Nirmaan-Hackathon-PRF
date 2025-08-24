import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { clearMessage } from '../store/routePlannerSlice';

const MessageArea: React.FC = () => {
  const dispatch = useAppDispatch();
  const { message } = useAppSelector(state => state.routePlanner);

  useEffect(() => {
    if (message && message.type !== 'loading') {
      const timer = setTimeout(() => {
        dispatch(clearMessage());
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [message, dispatch]);

  if (!message) {
    return null;
  }

  return (
    <div className={message.type}>
      {message.text}
    </div>
  );
};

export default MessageArea;
