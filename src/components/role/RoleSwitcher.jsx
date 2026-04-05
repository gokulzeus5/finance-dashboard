import React from 'react'

const RoleSwitcher = ({role , setRole}) => {
  return (
    <div className="bg-white p-3 rounded shadow flex justify-between">
      <span className="font-medium">Role:</span>
      <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
    className='border p-1'
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>


  )
}

export default RoleSwitcher
