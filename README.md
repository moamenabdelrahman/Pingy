# 💬 Pingy — Frontend

Pingy is a modern real-time chat application built with **Vue.js** and **SignalR**, designed to deliver a seamless and WhatsApp-like chatting experience.  
This is the **frontend** part of the project. You can find the backend repository here:  
👉 [Pingy Backend Repository](https://github.com/moamenabdelrahman/ChatApp)

---

## ✨ Features

| Feature | Demo |
|---------|------|
| 📝 Signup | [Demo Video](https://youtu.be/Iv1ITJP1Vxo?si=v9AImshxDkXMmQem) |
| 🔐 Login | [Demo Video](https://youtu.be/VWCtmhogp88?si=flnWqwkXSVGzjj8o) |
| 💬 Start New Chat | [Demo Video](https://youtu.be/y-HVpdcMD6s?si=lCFLC0x1JQLX__eq) |
| 👥 Create Group | [Demo Video](https://youtu.be/av8ztNzG-ik?si=RmCvHSVcb3-53MCA) |
| 🔗 Join Group code | [Demo Video](https://youtu.be/t-K19Ou_Ems?si=aIs-RfjqsHra4mAH) |
| 💌 Message a group member | [Demo Video](https://youtu.be/pfh5yXYcu74?si=Kz3RbseS58Q7jkDb) |
| 🚪 Leave Group | [Demo Video](https://youtu.be/tA6bSi7fvzo?si=M6MaZweh-aKUku2x) |
| ⏏️ Logout | [Demo Video](https://youtu.be/j8mlG6yBZTs?si=WjAC7JRoOzcjjzCP) |

---

## 🚀 Tech Stack

- **Vue.js 3** – Progressive JavaScript framework for building interactive UIs  
- **Pinia** – State management for handling authentication, UI navigation, and persistence (with `localStorage`)
- **SignalR** – Real-time communication with the backend hub  
- **Tailwind CSS** – Utility-first CSS framework for responsive, elegant styling  

### 🧠 Design Choices

- Used **Pinia** instead of Vue Router for navigation to **keep a static URL**, similar to WhatsApp Web.  
- Stored the **JWT access token** in Pinia and persisted it with `localStorage` across sessions.  
- Managed a **singleton SignalR connection** to maintain efficient and consistent real-time communication.  

---

## 📁 Project Structure
<pre>
src/<br>
├── assets/             # Static files like images<br>
├── components/         # Reusable Vue components
  ├── sidebar/          # Sidebar UI components
  ├── main_area/        # Chat area components
  └── auth/             # Login & Signup components<br>
├── services/           # Utility services
  ├── signalR.js        # Singleton SignalR connection
  └── time.js           # Message time formatting helper<br>
└── stores/             # Global Pinia stores
  ├── authStore.js      # Authentication state
  └── uiStore.js        # UI navigation and layout state
</pre>

---

## 📬 Get in Touch

I'd love to hear your feedback, ideas, or opportunities to collaborate!

- 💼 [LinkedIn - Moamen Abdelrahman](https://www.linkedin.com/in/moamen-abdelrahman05/)  
- 📧 Email: moamenabdelrahman05@gmail.com