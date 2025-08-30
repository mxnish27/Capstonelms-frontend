import React, { useEffect, useState } from "react";
import "../style/table.css";

const HolidayList = () => {
  const [holidays, setHolidays] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = [
        { date: "2025-01-01", name: "New Year" },
        { date: "2025-01-26", name: "Republic Day" },
        { date: "2025-08-15", name: "Independence Day" },
      ];
      setHolidays(data);
    };
    fetchData();
  }, []);

  return (
    <div className="table-container">
      <h2>Holiday List</h2>
      <table className="styled-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Holiday Name</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {holidays.length > 0 ? (
            holidays.map((holiday, index) => (
              <tr key={holiday._id || index}>
                <td>{index + 1}</td>
                <td>{holiday.name}</td>
                <td>{holiday.date}</td>
                <td>{holiday.day}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="no-data">
                No Holidays Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default HolidayList;
