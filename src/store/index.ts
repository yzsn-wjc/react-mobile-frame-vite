import { create } from 'zustand';

type State = {
  userInfo: IObject;
};

type Action = {
  setUserInfo: (userInfo: IObject) => any;
};

export const useCommonStore = create<State & Action>()((set, get) => ({
  userInfo: {},
  setUserInfo: (userInfo: IObject) => set({ userInfo }),
}));

// ----------------------- 以下是actions -----------------------

export const getUserInfo = () => {
  const { userInfo } = useCommonStore.getState();
  return userInfo;
};

export const setUserInfo = (userInfo: IObject) => {
  useCommonStore.getState().setUserInfo(userInfo);
};

// -----------------------  以下是effects -----------------------
export const getUserInfoEffect = async () => {
  try {
    setUserInfo({});
  } catch (error) {
    console.log(error);
  }
};
