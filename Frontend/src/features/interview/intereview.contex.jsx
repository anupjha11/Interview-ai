import { createContext, useState } from "react";

export const InterviewContex = createContext()

export const InterviewProvider = ({children})=>{
    const [loading, setLoading] = useState(false)
    const [report, setReport] = useState(null)
    const [reports, setReports] = useState([])

    return(
        <InterviewContex.Provider value={{loading, setLoading, report, setReport, reports, setReports}}>
            {children}
        </InterviewContex.Provider>
    )
}