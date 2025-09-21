import axios from "axios";
import { create } from "zustand";
import { v4 as uuidv4 } from 'uuid';


const useCategoriesStore = create((set, get) => ({
  categories: [],
  drawerOpen: false,
  categoryDrawerOpen: false,
  categoryId: null,
  setCategoryId: (id) => set({ categoryId: id }),
  setDrawerOpen: (open) => set({ drawerOpen: open }),
  setCategoryDrawerOpen: (open) => set({ categoryDrawerOpen: open }),
  searchKeys: "",
  setSearchKeys: (keys) => set({ searchKeys: keys }),
  tempChecked: {},
  getAllCategories: async () => {
    try {
      const res = await axios.get("http://localhost:3001/categories");
      set({ categories: res.data });
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  },
  addWidget: async (name, description, categoryId) => {
    const { categories } = get();
    const updatedCategories = categories.map((cat) =>
      cat.id === categoryId
        ? { ...cat, widgets: [...cat.widgets, { id: uuidv4(), name, description, checked: true }] }
        : cat
    );
    set({ categories: updatedCategories });
    const updatedCategory = updatedCategories.find(
      (cat) => cat.id === categoryId
    );
    try {
      await axios.patch(`http://localhost:3001/categories/${categoryId}`, {
        widgets: updatedCategory.widgets,
      });
      console.log("Widget added and category updated on server");
    } catch (err) {
      console.error("Failed to update category on server:", err);
    }
  },
  removeWidget: async (categoryId, widgetId) => {
    const { categories } = get();
    const updatedCategories = categories.map((cat) => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          widgets: cat.widgets.filter((w) => w.id !== widgetId)
        };
      }
      return cat;
    });

    set({ categories: updatedCategories });

    const updatedCategory = updatedCategories.find((c) => c.id === categoryId);
    try {
      await axios.patch(`http://localhost:3001/categories/${categoryId}`, {
        widgets: updatedCategory.widgets
      });
      console.log("Widget deleted successfully on server");
    } catch (err) {
      console.error("Failed to delete widget on server:", err);
    }
  },
  addCategory: async (name) => {
    const newCategory = {
      id: uuidv4(),
      title: name,
      widgets: []
    }
    try {
      const res = await axios.post("http://localhost:3001/categories", newCategory);
      set({ categories: [...get().categories, res.data] });
      console.log("New category added:", res.data);
    } catch (err) {
      console.error("Failed to add category:", err);
    }
  },

updateChecked: async (categoryId, widgetId, checked) => {
  set((state) => {
    const updatedCategories = state.categories.map((cat) => {
      if (cat.id === categoryId) {
        const updatedWidgets = cat.widgets.map((w) =>
          w.id === widgetId ? { ...w, checked } : w
        );
        axios
          .put(`http://localhost:3001/categories/${categoryId}`, {
            ...cat,
            widgets: updatedWidgets,
          })
          .then((res) => console.log("Category updated:", res.data))
          .catch((err) => console.error("Update failed:", err));

        return { ...cat, widgets: updatedWidgets };
      }
      return cat;
    });

    return { categories: updatedCategories };
  });
},

}));

export default useCategoriesStore;
