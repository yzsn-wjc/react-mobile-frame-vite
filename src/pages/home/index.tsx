import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'react-vant';

export default React.memo(() => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center pt-250">
      <Button
        round
        type="primary"
        onClick={() => {
          navigate('/home/sub-page');
        }}
      >
        点击跳转到子页面
      </Button>
    </div>
  );
});
