import React, { useEffect, useState } from "react";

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
    <div className="container my-4">
      <h2 className="text-center text-primary mb-4">Holiday List</h2>
      <div className="table-responsive">
        <table className="table table-bordered table-striped text-center">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Holiday Name</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {holidays.length > 0 ? (
              holidays.map((holiday, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{holiday.name}</td>
                  <td>{holiday.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-muted">
                  No Holidays Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HolidayList;
