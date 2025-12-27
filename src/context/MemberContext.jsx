import { createContext, useState } from "react";

export const MemberContext = createContext();

export function MemberProvider({ children }) {
  const [members, setMembers] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);

  // ADD MEMBER
  const addMember = (member) => {
    setMembers((prev) => [...prev, member]);
  };

  // MARK PAYMENT
  const markPaid = (email) => {
    const today = new Date().toLocaleDateString();

    setMembers((prev) =>
      prev.map((m) =>
        m.email === email
          ? { ...m, paid: true, paidDate: today }
          : m
      )
    );
  };

  // ✅ MARK ATTENDANCE (SAFE VERSION)
  const markAttendance = (email) => {
    const checkInTime = new Date().toLocaleString();
    
    setMembers((prev) =>
      prev.map((m) =>
        m.email === email
          ? {
              ...m,
              attendanceCount: (m.attendanceCount || 0) + 1,
              lastCheckIn: checkInTime
            }
          : m
      )
    );
  };

  // REMOVE MEMBER (OPTIONAL FEATURE)
  const removeMember = (email) => {
    setMembers((prev) =>
      prev.filter((m) => m.email !== email)
    );
  };

  // END MEMBERSHIP (MARK AS EXPIRED)
  const endMembership = (email) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.email === email
          ? {
              ...m,
              expiryDate: new Date().toDateString()
            }
          : m
      )
    );
  };
    const assignService = (email, service) => {
    setMembers((prev) =>
        prev.map((m) =>
        m.email === email ? { ...m, service } : m
        )
    );
    };


  return (
    <MemberContext.Provider
      value={{
        members,
        addMember,
        markPaid,
        markAttendance,
        endMembership,
        removeMember,
        assignService,
        selectedPlan,
        setSelectedPlan
      }}
    >
      {children}
    </MemberContext.Provider>
  );
}
