import {
  Layout,
} from "antd";
import { useEffect } from "react";


import Categories from "./compoenets/Categories";
import HeaderSection from "./compoenets/Header";
import AddCategory from "./compoenets/AddCategory";
import AddWidget from "./compoenets/AddWidget";
import useCategoriesStore from "./Store";
export default function CNAPPDashboard() {
  const { getAllCategories } = useCategoriesStore();
 useEffect(() => {
    getAllCategories()
  }, [])

  return (
    
    <>
      <Layout style={{ minHeight: "100vh", background: "#f7f9fc" }}>
        <HeaderSection />
        <h3 style={{ margin: "6px 0", fontSize: 16 }}>CNAPP Dashboard</h3>
        <Categories />
      </Layout>
      <AddWidget />
      <AddCategory />

    </>
  );
}
