import { createContext, ReactNode, useState } from "react";

interface SharedState {
  selectedItem: any;
  settlementId: any;
  setSelectedItem: (item: any) => void;
  setSettlementId: (id: any) => void;
}

interface SharedStateContextProps {
  sharedState: SharedState;
  handleClick: (item: any) => void;
}

export const SharedStateContext = createContext<SharedStateContextProps | null>(
  null
);

const SharedState: React.FC<{ children: ReactNode }> = ({ children }) => {
  const initialState = {
    selectedItem: null,
    settlementId: "",
    setSelectedItem: (item: any) =>
      setSharedState((prevState) => ({
        ...prevState,
        selectedItem: item,
      })),
      setSettlementId: (id: any) =>
        setSharedState((prevState) => ({
          ...prevState,
          settlementId: id,
        })),
  };

  const [sharedState, setSharedState] = useState<SharedState>(initialState);

  const handleClick = (item: any) => {
    setSharedState({ ...sharedState, selectedItem: item });
  };

  return (
    <SharedStateContext.Provider
      value={{
        sharedState,
        handleClick,
      }}
    >
      {children}
    </SharedStateContext.Provider>
  );
};

export default SharedState;
