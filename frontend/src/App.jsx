import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyPlants from "./pages/MyPlants";
import PlantForm from "./components/PlantForm";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminStats from "./pages/AdminStats";
import AdminUsers from "./pages/AdminUsers";
import AdminPlants from "./pages/AdminPlants";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import About from "./pages/About";


const plantsData = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    type: "Indoor Plant",
    water: "Every 7 days",
    sunlight: "Bright Indirect",
    image:
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Snake Plant",
    type: "Indoor Plant",
    water: "Every 14 days",
    sunlight: "Low to Bright",
    image:
      "https://images.unsplash.com/photo-1593482892290-f54927ae2bb3?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Peace Lily",
    type: "Flowering Plant",
    water: "Every 5 days",
    sunlight: "Indirect Light",
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=700&q=80",
  },
];

function App() {
  const [page, setPage] = useState("home");
  const [resetEmail, setResetEmail] = useState("");
  const [currentUser, setCurrentUser] = useState(
  JSON.parse(localStorage.getItem("plantcareUser")) || null
);

  const [plants, setPlants] = useState([]);
  const [search, setSearch] = useState("");
  const [adminStats, setAdminStats] = useState({
  totalUsers: 0,
  totalPlants: 0,
  activeAccounts: 0
});

const [userSearch, setUserSearch] = useState("");
const [adminUsers, setAdminUsers] = useState([]);
const [showAdminUsers, setShowAdminUsers] = useState(false);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [plantName, setPlantName] = useState("");
  const [plantType, setPlantType] = useState("");
  const [watering, setWatering] = useState("");
  const [sunlight, setSunlight] = useState("");
  const [description, setDescription] = useState("");
  const [plantImage, setPlantImage] = useState("");
  const [editingPlantId, setEditingPlantId] = useState(null);
  const [plantFile, setPlantFile] = useState(null);
  const handlePlantImageChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    showMessage("Please select an image file.");
    return;
  }

  const imageUrl = URL.createObjectURL(file);

  setPlantImage(imageUrl);
  setPlantFile(file);
};
useEffect(() => {
  if (page !== "admin") {
    return;
  }
console.log("ADMIN PAGE LOADED");
  const fetchAdminData = async () => {
    try {
      const statsResponse = await fetch(
        "http://localhost:5000/api/admin/stats"
      );

      const statsData = await statsResponse.json();
      console.log("ADMIN STATS DATA:", statsData);

      if (statsResponse.ok) {
        setAdminStats({
          totalUsers: statsData.totalUsers,
          totalPlants: statsData.totalPlants,
          activeAccounts: statsData.activeAccounts
        });
      }

      const usersResponse = await fetch(
        "http://localhost:5000/api/users/all"
      );

      const usersData = await usersResponse.json();
      console.log("ALL USERS FROM API:", usersData.users);

      if (usersResponse.ok) {
        setAdminUsers(usersData.users);
      }

    } catch (error) {
      console.error("Admin data error:", error);
    }
  };

  fetchAdminData();
}, [page]);

useEffect(() => {
  if (page !== "admin-users") {
    return;
  }

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/users/all"
      );

      const data = await response.json();
      
      console.log("USERS RESPONSE:", response.status);
      console.log("USERS DATA:", data);

      if (response.ok) {
        setAdminUsers(data.users);
      }
    } catch (error) {
      console.error("Users data error:", error);
    }
  };

  fetchUsers();
}, [page]);
useEffect(() => {
  if (!currentUser) {
    setPlants([]);
    return;
  }

  const fetchPlants = async () => {
    try {
      let url;

      if (currentUser.role === "admin") {
        url = "http://localhost:5000/api/plants";
      } else {
        url = `http://localhost:5000/api/plants?userId=${currentUser.id}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      console.log("PLANTS:", data);

      if (response.ok) {
        setPlants(data.plants || []);
      }
    } catch (error) {
      console.error("Error fetching plants:", error);
    }
  };

  fetchPlants();

}, [currentUser]);
// ADMIN STATS
useEffect(() => {
  if (!currentUser || currentUser.role !== "admin") {
    return;
  }

  const fetchAdminStats = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/stats"
      );

      const statsData = await response.json();

      console.log("ADMIN STATS DATA:", statsData);

      if (response.ok) {
        setAdminStats(statsData);
      }

    } catch (error) {
      console.error("Error fetching admin stats:", error);
    }
  };

  fetchAdminStats();

}, [currentUser]);
  const showMessage = (message) => {
    window.alert(message);
  };
  const handleLogout = () => {
  localStorage.removeItem("plantcareUser");
  setCurrentUser(null);
  setPlants([]);
  setPage("home");
};

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!loginEmail || !loginPassword) {
      showMessage("Please enter your email and password.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/users/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: loginEmail,
            password: loginPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Login failed");
        return;
      }

      localStorage.setItem(
        "plantcareUser",
        JSON.stringify(data.user)
      );

      setCurrentUser(data.user);
      console.log("LOGIN USER:", data.user);
      showMessage("Login Successful!");

              if (data.user.role === "admin") {
          setPage("admin");
        } else {
          setPage("dashboard");
        }
    } catch (error) {
      console.error(error);

      showMessage(
        "Server connection failed. Make sure backend is running on port 5000."
      );
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !registerPassword || !confirmPassword) {
      showMessage("Please fill in all fields.");
      return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!validEmail.test(email)) {
  showMessage("Please enter a valid email address.");
  return;
}

    if (registerPassword.length < 8) {
      showMessage("Password must be at least 8 characters.");
      return;
    }

    if (registerPassword !== confirmPassword) {
      showMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name,
            email: email,
            password: registerPassword,
          }),
        }
      );

      const data = await response.json();
      console.log("ADD PLANT RESPONSE:", response.status);
      console.log("ADD PLANT DATA:", data);

      if (!response.ok) {
        showMessage(data.message || "Registration failed");
        return;
      }

      showMessage("Account created successfully!");

      setName("");
      setEmail("");
      setRegisterPassword("");
      setConfirmPassword("");

      setPage("login");
    } catch (error) {
      console.error(error);

      showMessage(
        "Server connection failed. Make sure backend is running on port 5000."
      );
    }
  };

  const addPlant = async (e) => {
  e.preventDefault();

  if (!currentUser) {
    showMessage("Please login first.");
    setPage("login");
    return;
  }

  if (!plantName || !plantType || !watering || !sunlight) {
    showMessage("Please fill in all required fields.");
    return;
  }

  try {
    const formData = new FormData();

    formData.append("name", plantName);
    formData.append("category", plantType);
    formData.append("wateringFrequency", watering);
    formData.append("sunlight", sunlight);
    formData.append("description", description);

    if (!editingPlantId) {
      formData.append("userId", currentUser.id);
    }

    if (plantFile) {
      formData.append("image", plantFile);
    }

    const url = editingPlantId
      ? `http://localhost:5000/api/plants/${editingPlantId}`
      : "http://localhost:5000/api/plants/add";

    const response = await fetch(url, {
      method: editingPlantId ? "PUT" : "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || "Failed to save plant.");
      return;
    }

    if (editingPlantId) {
      setPlants(
        plants.map((plant) =>
          (plant.id || plant._id) === editingPlantId
            ? data.plant
            : plant
        )
      );

      showMessage("Plant updated successfully!");
    } else {
      setPlants([...plants, data.plant]);

      showMessage("Plant added successfully!");
    }

    setPlantName("");
    setPlantType("");
    setWatering("");
    setSunlight("");
    setDescription("");
    setPlantImage("");
    setPlantFile(null);
    setEditingPlantId(null);

    setPage("plants");

  } catch (error) {
    console.error("Save plant error:", error);
    showMessage("Server connection failed.");
  }
};

  const deletePlant = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this plant?"
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/plants/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || "Failed to delete plant.");
      return;
    }

    setPlants(
      plants.filter(
        (plant) => (plant.id || plant._id) !== id
      )
    );

    showMessage("Plant deleted successfully!");
  } catch (error) {
    console.error("Delete plant error:", error);
    showMessage("Server connection failed.");
  }
};

  const filteredPlants = plants.filter((plant) => {
  const plantName = String(plant.name || "").toLowerCase();
  const plantType = String(plant.type || plant.category || "").toLowerCase();
  const searchText = String(search || "").toLowerCase();

  return (
    plantName.includes(searchText) ||
    plantType.includes(searchText)
  );
});
  return (
    <div className="app">
       <Navbar
  page={page}
  setPage={setPage}
  currentUser={currentUser}
  handleLogout={handleLogout}
/>
      {page === "home" && (
      <Home setPage={setPage} />
    )}

{page === "profile" && (
  <Profile
    currentUser={currentUser}
    setPage={setPage}
  />
)}
      {page === "login" && (
  <Login
    setPage={setPage}
    handleLogin={handleLogin}
    loginEmail={loginEmail}
    setLoginEmail={setLoginEmail}
    loginPassword={loginPassword}
    setLoginPassword={setLoginPassword}
  />
)}

{page === "reset-password" && (
  <ResetPassword
    setPage={setPage}
    email={resetEmail}
  />
)}
{page === "register" && (
  <Register
    setPage={setPage}
    handleRegister={handleRegister}
    name={name}
    setName={setName}
    email={email}
    setEmail={setEmail}
    registerPassword={registerPassword}
    setRegisterPassword={setRegisterPassword}
    confirmPassword={confirmPassword}
    setConfirmPassword={setConfirmPassword}
  />
)}
      
  {page === "forgot-password" && (
  <ForgotPassword
    setPage={setPage}
    setResetEmail={setResetEmail}
  />
)}   
  {page === "dashboard" &&
  currentUser?.role === "admin" && (
    <AdminDashboard
      adminStats={adminStats}
      setPage={setPage}
    />
)}

{page === "dashboard" &&
  currentUser?.role !== "admin" && (
    <Dashboard
      plants={plants}
      setPage={setPage}
    />
)}
{page === "admin" && (
  <AdminDashboard
    adminStats={adminStats}
    setPage={setPage}
  />
)}
  {page === "admin-stats" && (
  <AdminStats
    adminStats={adminStats}
    setPage={setPage}
  />
)}
{page === "admin-users" && (
  <AdminUsers
    adminUsers={adminUsers}
    setAdminUsers={setAdminUsers}
    userSearch={userSearch}
    setUserSearch={setUserSearch}
    setPage={setPage}
  />
)}
{page === "admin-plants" && (
  <AdminPlants
    plants={plants}
    setPage={setPage}
    deletePlant={deletePlant}
  />
)}

{page === "about" && (
  <About setPage={setPage} />
)}
{page === "add" && (
  <PlantForm
    addPlant={addPlant}
    plantName={plantName}
    setPlantName={setPlantName}
    plantType={plantType}
    setPlantType={setPlantType}
    watering={watering}
    setWatering={setWatering}
    sunlight={sunlight}
    setSunlight={setSunlight}
    plantImage={plantImage}
    handlePlantImageChange={handlePlantImageChange}
    description={description}
    setDescription={setDescription}
    setPage={setPage}
  />
)}
      
{page === "plants" && (
  <MyPlants
    filteredPlants={filteredPlants}
    search={search}
    setSearch={setSearch}
    setPage={setPage}
    setEditingPlantId={setEditingPlantId}
    setPlantName={setPlantName}
    setPlantType={setPlantType}
    setWatering={setWatering}
    setSunlight={setSunlight}
    setDescription={setDescription}
    setPlantImage={setPlantImage}
    setPlantFile={setPlantFile}
    deletePlant={deletePlant}
  />
)}

      <footer className="footer">

        <div className="footer-brand">
          🌿 PlantCare
        </div>

        <p>
          Smart plant management for healthier,
          happier plants.
        </p>

        <span>
          © 2026 PlantCare
        </span>

      </footer>

    </div>
  );
}

export default App;