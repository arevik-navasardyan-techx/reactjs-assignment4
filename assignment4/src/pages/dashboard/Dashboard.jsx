import "./Dashboard.css"
import Card from "../../components/cards/Card";
import Title from "../../components/title/Title";
import Activity from "../../components/activities/Activity";
import Header from "../../components/header/Header";
import { UserContext } from "../../context/ContextProvider";
import dayjs from "dayjs";
import { useContext, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";


export default function Dashboard() {
  const { user } = useContext(UserContext);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (user) {
      setCurrentUser(user);
    } else {
      const savedUser = localStorage.getItem("currentUser");
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        if (parsedUser.id.toString() === id) {
          setCurrentUser(parsedUser);
        } else {
          navigate("/");
        }
      } else {
        navigate("/");
      }
    }
  }, [user, id, navigate]);

  if (!currentUser) return <p>Loading...</p>; 

  const { userName, email } = currentUser;
  const today = dayjs().format("dddd, MMMM D, YYYY");
  return (
    <>
      <Header userName={userName}></Header>
      <Title
        mainText={`Wellcome back, ${userName}`}
        smallText={`Today is ${today}`}
      ></Title>
      <div className="dashboard-container">
        <div className="cards-container">
          <Card
            upperText="Profile"
            className="blue"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-user h-5 w-5 text-white"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            }
            mainText={userName}
            userStatus="Active user"
          ></Card>
          <Card
            upperText="Email"
            className="orange"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-mail h-5 w-5 text-white"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
            }
            mainText={email}
            userStatus="Verified account"
          ></Card>
          <Card
            upperText="Last login"
            className="green"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-calendar h-5 w-5 text-white"
              >
                <path d="M8 2v4"></path>
                <path d="M16 2v4"></path>
                <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                <path d="M3 10h18"></path>
              </svg>
            }
            mainText="Today"
            userStatus="Session active"
          ></Card>
        </div>

        <div className="recentActivity">
          <div className="recentActivity-title">
            <div className="pink-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-activity h-5 w-5 text-white"
              >
                <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path>
              </svg>
            </div>
            Recent Activity
          </div>
          <div className="activities">
            <p className="your-recent-act">Your recent dashboard activities</p>
            <Activity
              className="green-act"
              text="Successfully logged in"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-trending-up w-4 h-4 text-green-600"
                >
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                  <polyline points="16 7 22 7 22 13"></polyline>
                </svg>
              }
            ></Activity>
            <Activity
              className="blue-act"
              text="Dashboard accessed"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-activity w-4 h-4 text-blue-600"
                >
                  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path>
                </svg>
              }
            ></Activity>
          </div>
        </div>
      </div>
    </>
  );
}
