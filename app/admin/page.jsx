"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Components
import  Sidebar  from "../components/admin/Sidebar";
import  OverviewTab  from "../components/admin/OverviewTab";
import ReservationsTab  from "../components/admin/ReservationsTab";
import GalleryTab  from "../components/admin/GalleryTab";
import MessagesTab  from "../components/admin/MessagesTab";
import Modal  from "../components/admin/Modal";
import ReservationForm  from "../components/admin/ReservationForm";
import GalleryForm  from "../components/admin/GalleryForm";
import MessageStatusForm  from "../components/admin/MessageStatusForm";
import ProfileTab from "../components/admin/ProfileTab";
import ProfileForm from "../components/admin/ProfileForm";
import PasswordChangeForm from "../components/admin/PasswordChangeForm";

export default function AdminDashboard() {
  const router = useRouter();

  // Auth & UI State
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Data State
  const [reservations, setReservations] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  // ----------------------------
  // 🚀 AUTH CHECK
  // ----------------------------
  useEffect(() => {
    if (typeof window === "undefined") return;

    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (!token || !storedUser) {
      router.push("/");
      return;
    }

    setUser(JSON.parse(storedUser));
    fetchAllData();

    setLoading(false);
  }, []);

  // ----------------------------
  // 🚀 FETCH ALL DATA
  // ----------------------------
  const fetchAllData = async () => {
    await Promise.all([
      fetchReservations(),
      fetchGalleryImages(),
      fetchContactMessages(),
    ]);
  };

  const fetchReservations = async () => {
    try {
      const res = await fetch("/api/reservations");
      const data = await res.json();
      setReservations(data.reservations || []);
    } catch (err) {
      console.error("Error fetching reservations:", err);
    }
  };

  const fetchGalleryImages = async () => {
    try {
      const res = await fetch("/api/gallery");
      const data = await res.json();
      setGalleryImages(data.data || []);
     
    } catch (err) {
      console.error("Error fetching gallery:", err);
    }
  };

  const fetchContactMessages = async () => {
    try {
      const res = await fetch("/api/contact");
      const data = await res.json();
      setContactMessages(data.messages || []);
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  };

  // ----------------------------
  // 🚀 MODAL HANDLING
  // ----------------------------
  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType("");
    setEditingItem(null);
    setFormData({});
  };

//   const handleSubmit = async () => {
//     try {
//       let endpoint = "";
//       let method = editingItem ? "PUT" : "POST";

//       if (modalType === "reservation") {
//         endpoint = editingItem
//           ? `/api/reservations/${editingItem._id}`
//           : `/api/reservations`;
//       } else if (modalType === "gallery") {
//         endpoint = editingItem
//           ? `/api/gallery/${editingItem._id}`
//           : `/api/gallery`;
//       } else if (modalType === "contact") {
//         endpoint = `/api/contact/${editingItem._id}`;
//         method = "PUT";
//       }
//       else if (modalType === "profile") {
//         endpoint = `/api/auth/profile/${editingItem.id}`;
//         method = "PUT";
//       }
//       if (modalType === "password") {
//   endpoint = `/api/auth/change-password`;
//   method = "PUT";
// }

//       const res = await fetch(endpoint, {
//         method,
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       if (res.ok) {
//         closeModal();
//         fetchAllData();
//       }
//     } catch (err) {
//       console.error("Error submitting:", err);
//     }
//   };

// const handleSubmit = async () => {
//   try {
//     let endpoint = "";
//     let method = editingItem ? "PUT" : "POST";

//     // RESERVATIONS
//     if (modalType === "reservation") {
//       endpoint = editingItem
//         ? `/api/reservations/${editingItem._id}`
//         : `/api/reservations`;
//     }

//     // GALLERY
//     else if (modalType === "gallery") {
//       endpoint = editingItem
//         ? `/api/gallery/${editingItem._id}`
//         : `/api/gallery`;
//     }

//     // CONTACT MESSAGE STATUS
//     else if (modalType === "contact") {
//       endpoint = `/api/contact/${editingItem._id}`;
//       method = "PUT";
//     }

//     // PROFILE UPDATE
//     else if (modalType === "profile") {
//       endpoint = `/api/auth/profile/${editingItem._id}`;
//       method = "PUT";
//     }

//     // PASSWORD CHANGE
//     else if (modalType === "password") {
//       endpoint = `/api/auth/change-password`;
//       method = "PUT";
//     }

//     const res = await fetch(endpoint, {
//       method,
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(formData),
//     });

//     if (res.ok) {
//       closeModal();

//       // Update localStorage user after profile update
//       if (modalType === "profile") {
//         const updatedUser = await res.json();
//         localStorage.setItem("user", JSON.stringify(updatedUser.user));
//         setUser(updatedUser.user);
//       }

//       fetchAllData();
//     }
//   } catch (err) {
//     console.error("Error submitting:", err);
//   }
// };

const handleSubmit = async () => {
  try {
    let endpoint = "";
    let method = editingItem ? "PUT" : "POST";

    // RESERVATIONS
    if (modalType === "reservation") {
      endpoint = editingItem
        ? `/api/reservations/${editingItem._id}`
        : `/api/reservations`;
    }

    // GALLERY
    else if (modalType === "gallery") {
      endpoint = editingItem
        ? `/api/gallery/${editingItem._id}`
        : `/api/gallery`;
    }

    // CONTACT MESSAGE STATUS
    else if (modalType === "contact") {
      endpoint = `/api/contact/${editingItem._id}`;
      method = "PUT";
    }

    // PROFILE UPDATE
    else if (modalType === "profile") {
      const userId = user?.id; // use localStorage user id
      if (!userId) throw new Error("User ID is missing");
      endpoint = `/api/auth/profile/${userId}`;
      method = "PUT";
    }

    // PASSWORD CHANGE
    else if (modalType === "password") {
      const userId = user?.id; // use localStorage user id
      if (!userId) throw new Error("User ID is missing");
      endpoint = `/api/auth/change-password/${userId}`;
      method = "PUT";
    }

    const res = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      const data = await res.json();
      closeModal();

      // Update localStorage user after profile update
      if (modalType === "profile") {
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
      }

      fetchAllData();
    } else {
      const errData = await res.json();
      console.error("Submit error:", errData.error || "Unknown error");
    }
  } catch (err) {
    console.error("Error submitting:", err);
  }
};

  const handleDelete = async (type, id) => {
    if (!confirm("Are you sure you want to delete this item?")) return;

    try {
      const endpoint =
        type === "reservation"
          ? `/api/reservations/${id}`
          : type === "gallery"
          ? `/api/gallery/${id}`
          : `/api/contact/${id}`;

      const res = await fetch(endpoint, { method: "DELETE" });

      if (res.ok) fetchAllData();
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push("/");
  };

  // ----------------------------
  // 🚀 STATS
  // ----------------------------
  const stats = {
    totalReservations: reservations.length,
    pendingReservations: reservations.filter((r) => r.status === "pending")
      .length,
    galleryImages: galleryImages.length,
    unreadMessages: contactMessages.filter((m) => m.status === "new").length,
  };

  // ----------------------------
  // 🚀 LOADING UI
  // ----------------------------
  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-300">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // ----------------------------
  // 🚀 RENDER MODAL CONTENT
  // ----------------------------
  const renderModalContent = () => {
    switch (modalType) {
      case "reservation":
        return <ReservationForm formData={formData} onChange={setFormData} />;
      case "gallery":
        return <GalleryForm formData={formData} onChange={setFormData} />;
      case "contact":
        return <MessageStatusForm formData={formData} onChange={setFormData} />;
      case "profile":
        return <ProfileForm formData={formData} onChange={setFormData} />;
      case "password":
        return <PasswordChangeForm formData={formData} onChange={setFormData} />;
      default:
        return null;
    }
  };

  const modalTitle =
    modalType === "password"
    ? "Change Password"
    : editingItem
    ? `Edit ${modalType}`
    : `Add ${modalType}`;

  // ----------------------------
  // 🚀 MAIN RENDER
  // ----------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        activeTab={activeTab}
        stats={{
          pendingReservations: stats.pendingReservations,
          unreadMessages: stats.unreadMessages,
        }}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onTabChange={setActiveTab}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main
        className={`transition-all duration-300 ${
          sidebarOpen ? "ml-64" : "ml-20"
        } p-8`}
      >
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-400 mb-8">Manage your venue operations</p>

        {/* Tabs */}
        {activeTab === "overview" && (
          <OverviewTab stats={stats} onTabChange={setActiveTab} />
        )}

        {activeTab === "reservations" && (
          <ReservationsTab
            reservations={reservations}
            onAdd={() => openModal("reservation")}
            onEdit={(item) => openModal("reservation", item)}
            onDelete={(id) => handleDelete("reservation", id)}
          />
        )}

        {activeTab === "gallery" && (
          <GalleryTab
            images={galleryImages}
            onAdd={() => openModal("gallery")}
            onEdit={(item) => openModal("gallery", item)}
            onDelete={(id) => handleDelete("gallery", id)}
          />
        )}

        {activeTab === "messages" && (
          <MessagesTab
            messages={contactMessages}
            onUpdateStatus={(item) => openModal("contact", item)}
            onDelete={(id) => handleDelete("contact", id)}
          />
        )}
        {activeTab === "profile" && (
          <ProfileTab
            user={user}
            onEdit={() => openModal("profile", user)}
            onPasswordChange={() => openModal("password")}
          />
        )}
          </main>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        title={modalTitle}
        onClose={closeModal}
        onSubmit={handleSubmit}
        submitLabel={editingItem ? "Update" : "Create"}
      >
        {renderModalContent()}
      </Modal>
    </div>
  );
}
