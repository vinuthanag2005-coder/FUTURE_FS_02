import React from "react";

function ActivityLog({ activities }) {
  return (
    <div>
      <h2>Activity Log</h2>

      {activities.length === 0 ? (
        <p>No activities yet</p>
      ) : (
        <ul>
          {activities.map((act, index) => (
            <li key={index}>
              {act.action} - {act.time}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ActivityLog;