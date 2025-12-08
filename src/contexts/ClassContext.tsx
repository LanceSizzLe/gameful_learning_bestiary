import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { DnDClass, DND_CLASSES } from "@/data/classData";

interface ClassContextType {
  selectedClassId: string | null;
  selectedClass: DnDClass | null;
  setSelectedClass: (classId: string | null) => void;
  hasSelectedClass: boolean;
}

const ClassContext = createContext<ClassContextType | undefined>(undefined);

const STORAGE_KEY = "bestiary-selected-class";

export const ClassProvider = ({ children }: { children: ReactNode }) => {
  const [selectedClassId, setSelectedClassId] = useState<string | null>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored || null;
  });

  useEffect(() => {
    if (selectedClassId) {
      localStorage.setItem(STORAGE_KEY, selectedClassId);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [selectedClassId]);

  const selectedClass = selectedClassId ? DND_CLASSES[selectedClassId] || null : null;

  return (
    <ClassContext.Provider
      value={{
        selectedClassId,
        selectedClass,
        setSelectedClass: setSelectedClassId,
        hasSelectedClass: !!selectedClassId,
      }}
    >
      {children}
    </ClassContext.Provider>
  );
};

export const useClass = () => {
  const context = useContext(ClassContext);
  if (!context) {
    throw new Error("useClass must be used within ClassProvider");
  }
  return context;
};
