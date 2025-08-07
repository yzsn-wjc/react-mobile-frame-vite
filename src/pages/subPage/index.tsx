import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'react-vant';

export default React.memo(() => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center pt-250">
      <Button
        round
        type="danger"
        onClick={() => {
          navigate(-1);
        }}
      >
        返回
      </Button>
    </div>
  );
});
