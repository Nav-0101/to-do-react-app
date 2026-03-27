import { ListTodo } from "lucide-react";

export const Header = () => {
  return (
    <>
      <header className="header">
        <div className="header-content">
          <div className="header-inner">
            <div className="header-logo">
              <div className="header-logo-icon">
                <ListTodo size={20} color="white" />
              </div>
              <h1 className="header-title">TO-DO APP</h1>
            </div>
            <div className="header-actions">
              {/* <div className="header-status">
                  <span className="status-dot"></span>
                  <span>Online</span>
                </div> */}
              <div className="user-avatar">NP</div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
