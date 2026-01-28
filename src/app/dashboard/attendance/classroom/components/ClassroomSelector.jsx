import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, School } from "lucide-react";
import { useState } from "react";
import { CgBoy } from "react-icons/cg";

const ClassRoomSelector = ({
  value,
  onChange,
  theme,
  availableClassRooms,
  currentColors,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedClassRoom = availableClassRooms.find(
    (classRoom) => classRoom === value
  );

  return (
    <div className="relative">
      {/* Selected Classroom Label */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={` py-5 px-2 flex gap-x-4 items-center justify-center rounded-2xl border cursor-pointer transition-all duration-300 
             ${theme === "dark" ? "bg-gray-700/50" : "bg-gray-50/50"} ${
          theme === "dark" ? "border-gray-200" : "border-pink-300"
        }  
         `}
        onClick={() => setIsOpen(!isOpen)}
      >
        {" "}
        <School className={`size-6 ${currentColors.text.primary}`} />
        <div className="flex items-center text-lg tracking-wider">
          {selectedClassRoom ? (
            <>
              <div className="flex flex-row items-center justify-between gap-8">
                <div className={`font-medium ${currentColors.text.primary}`}>
                  {selectedClassRoom.name}
                </div>
                <span
                  className={`font-medium tracking-wide hidden lg:block ${currentColors.text.primary}`}
                >
                  {selectedClassRoom._count.assignments}
                </span>
              </div>
              <ChevronDown
                className={`ml-2 size-8 ${
                  currentColors.text.primary
                } transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </>
          ) : availableClassRooms.length > 0 ? (
            <span className={`${currentColors.text.primary}`}>
              Select a classroom
            </span>
          ) : (
            <span className={`${currentColors.text.primary}`}>
              No class available
            </span>
          )}
        </div>
      </motion.div>

      {/* Available Classrooms selection list */}
      <AnimatePresence>
        {isOpen && availableClassRooms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`max-h-[250px] overflow-y-auto absolute z-50 w-full mt-2 border ${
              theme === "dark"
                ? "bg-gray-700/50 border-gray-200"
                : "bg-gray-50/50 border-pink-300"
            } 
            backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden`}
          >
            {availableClassRooms &&
              availableClassRooms.length > 0 &&
              availableClassRooms.map((classRoom) => {
                {
                  /* classroom option */
                }
                return (
                  <motion.div
                    key={classRoom.id}
                    whileHover={
                      theme === "dark"
                        ? { backgroundColor: "rgba(255, 255, 255, 0.1)" }
                        : { backgroundColor: "rgba(0, 0, 0, 0.05)" }
                    }
                    className={`p-4 cursor-pointer border-b  last:border-b-0 ${
                      theme === "dark" ? "border-gray-200" : "border-pink-300"
                    }`}
                    onClick={() => {
                      if (classRoom !== selectedClassRoom) {
                        onChange(classRoom);
                      }
                      setIsOpen(false);
                    }}
                  >
                    <div
                      className={`flex flex-row px-4 justify-between items-center pl-8 gap-x-4 ${currentColors.text.primary}`}
                    >
                      <div className="font-semibold">{classRoom.name}</div>
                      <div className="flex flex-row gap-x-5 items-center">
                        <span
                          className={`font-semibold text-lg tracking-wide hidden lg:block `}
                        >
                          {classRoom._count.assignments}
                        </span>
                        <CgBoy size={24} />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClassRoomSelector;
