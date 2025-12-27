import { createContext, useState } from "react"

export const GymContext = createContext()

const GymProvider = ({ children }) => {
  const [members, setMembers] = useState([
    { name: "Rahul", status: "Active" },
    { name: "Anita", status: "Expired" }
  ])

  return (
    <GymContext.Provider value={{ members, setMembers }}>
      {children}
    </GymContext.Provider>
  )
}

export default GymProvider
