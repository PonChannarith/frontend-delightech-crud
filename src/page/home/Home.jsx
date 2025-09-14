import React from 'react'
import Background from '../../components/background/Background';
const Home = () => {
  return (
    <div>
        <Background />
        <section className="w-[100%] mx-auto">
        </section>
      
    </div>
  )
}

export default Home;

// import { useEffect, useState } from "react";
// import Background from "../../components/background/Background";
// import FooterCard from "../../components/footer/FooterCard";

// const Home = () => {
//   const [role, setRole] = useState("");

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     if (user?.roles?.includes("ROLE_ADMIN")) setRole("admin");
//     else setRole("user");
//   }, []);

//   return (
//     <div>
//       <Background />
//       <section className="w-[100%] mx-auto mt-8">
//         <h1>Welcome {role === "admin" ? "Admin" : "User"}</h1>
//         {role === "admin" ? (
//           <p>You have admin privileges</p>
//         ) : (
//           <p>You have normal user privileges</p>
//         )}
//         {/* Render admin-only components conditionally */}
//         {role === "admin" && <div> {/* Admin-only content */} </div>}
//       </section>
//       <FooterCard />
//     </div>
//   );
// };

// export default Home;

