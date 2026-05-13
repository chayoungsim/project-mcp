import { Outlet } from "react-router-dom";

const SubLayout = () => {
  return (
    <div className="subLayout">
        <Outlet />
    </div>
  )
}

export default SubLayout