
import { useEffect, useState } from "react";
import { useAdmin } from "../context/AdminContext";

const STORAGE_KEY = "digitaly_categories";

const languages = [
  { key: "en", label: "English" },
  { key: "ta", label: "Tamil" },
  { key: "hi", label: "Hindi" },
  { key: "ml", label: "Malayalam" },
];

const emptyNames = {
  en: "",
  ta: "",
  hi: "",
  ml: "",
};

const initialCategories = [
  {
    id: "world",
    names: {
      en: "World",
      ta: "உலகம்",
      hi: "विश्व",
      ml: "ലോകം",
    },
    subcategories: [
      {
        id: "international-news",
        names: {
          en: "International News",
          ta: "சர்வதேச செய்திகள்",
          hi: "अंतरराष्ट्रीय समाचार",
          ml: "അന്താരാഷ്ട്ര വാർത്തകൾ",
        },
      },
      {
        id: "global-affairs",
        names: {
          en: "Global Affairs",
          ta: "உலக விவகாரங்கள்",
          hi: "वैश्विक मामले",
          ml: "ആഗോള കാര്യങ്ങൾ",
        },
      },
    ],
  },
  {
    id: "india",
    names: {
      en: "India",
      ta: "இந்தியா",
      hi: "भारत",
      ml: "ഇന്ത്യ",
    },
    subcategories: [
      {
        id: "national-news",
        names: {
          en: "National News",
          ta: "தேசிய செய்திகள்",
          hi: "राष्ट्रीय समाचार",
          ml: "ദേശീയ വാർത്തകൾ",
        },
      },
      {
        id: "state-news",
        names: {
          en: "State News",
          ta: "மாநில செய்திகள்",
          hi: "राज्य समाचार",
          ml: "സംസ്ഥാന വാർത്തകൾ",
        },
      },
    ],
  },
  {
    id: "politics",
    names: {
      en: "Politics",
      ta: "அரசியல்",
      hi: "राजनीति",
      ml: "രാഷ്ട്രീയം",
    },
    subcategories: [
      {
        id: "elections",
        names: {
          en: "Elections",
          ta: "தேர்தல்கள்",
          hi: "चुनाव",
          ml: "തിരഞ്ഞെടുപ്പുകൾ",
        },
      },
      {
        id: "government",
        names: {
          en: "Government",
          ta: "அரசாங்கம்",
          hi: "सरकार",
          ml: "സർക്കാർ",
        },
      },
    ],
  },
  {
    id: "business",
    names: {
      en: "Business",
      ta: "வணிகம்",
      hi: "व्यापार",
      ml: "ബിസിനസ്",
    },
    subcategories: [
      {
        id: "stock-market",
        names: {
          en: "Stock Market",
          ta: "பங்குச் சந்தை",
          hi: "शेयर बाजार",
          ml: "ഓഹരി വിപണി",
        },
      },
      {
        id: "economy",
        names: {
          en: "Economy",
          ta: "பொருளாதாரம்",
          hi: "अर्थव्यवस्था",
          ml: "സമ്പദ്‌വ്യവസ്ഥ",
        },
      },
    ],
  },
  {
    id: "technology",
    names: {
      en: "Technology",
      ta: "தொழில்நுட்பம்",
      hi: "प्रौद्योगिकी",
      ml: "സാങ്കേതികവിദ്യ",
    },
    subcategories: [
      {
        id: "artificial-intelligence",
        names: {
          en: "Artificial Intelligence",
          ta: "செயற்கை நுண்ணறிவு",
          hi: "कृत्रिम बुद्धिमत्ता",
          ml: "കൃത്രിമബുദ്ധി",
        },
      },
      {
        id: "gadgets",
        names: {
          en: "Gadgets",
          ta: "மின்னணு சாதனங்கள்",
          hi: "गैजेट्स",
          ml: "ഗാഡ്ജറ്റുകൾ",
        },
      },
    ],
  },
  {
    id: "sports",
    names: {
      en: "Sports",
      ta: "விளையாட்டு",
      hi: "खेल",
      ml: "കായികം",
    },
    subcategories: [
      {
        id: "cricket",
        names: {
          en: "Cricket",
          ta: "கிரிக்கெட்",
          hi: "क्रिकेट",
          ml: "ക്രിക്കറ്റ്",
        },
      },
      {
        id: "football",
        names: {
          en: "Football",
          ta: "கால்பந்து",
          hi: "फुटबॉल",
          ml: "ഫുട്ബോൾ",
        },
      },
    ],
  },
  {
    id: "entertainment",
    names: {
      en: "Entertainment",
      ta: "பொழுதுபோக்கு",
      hi: "मनोरंजन",
      ml: "വിനോദം",
    },
    subcategories: [
      {
        id: "movies",
        names: {
          en: "Movies",
          ta: "திரைப்படங்கள்",
          hi: "फिल्में",
          ml: "സിനിമകൾ",
        },
      },
      {
        id: "television",
        names: {
          en: "Television",
          ta: "தொலைக்காட்சி",
          hi: "टेलीविजन",
          ml: "ടെലിവിഷൻ",
        },
      },
    ],
  },
  {
    id: "science",
    names: {
      en: "Science",
      ta: "அறிவியல்",
      hi: "विज्ञान",
      ml: "ശാസ്ത്രം",
    },
    subcategories: [
      {
        id: "space",
        names: {
          en: "Space",
          ta: "விண்வெளி",
          hi: "अंतरिक्ष",
          ml: "ബഹിരാകാശം",
        },
      },
      {
        id: "research",
        names: {
          en: "Research",
          ta: "ஆராய்ச்சி",
          hi: "अनुसंधान",
          ml: "ഗവേഷണം",
        },
      },
    ],
  },
  {
    id: "health",
    names: {
      en: "Health",
      ta: "ஆரோக்கியம்",
      hi: "स्वास्थ्य",
      ml: "ആരോഗ്യം",
    },
    subcategories: [],
  },
  {
    id: "education",
    names: {
      en: "Education",
      ta: "கல்வி",
      hi: "शिक्षा",
      ml: "വിദ്യാഭ്യാസം",
    },
    subcategories: [],
  },
  {
    id: "culture",
    names: {
      en: "Culture",
      ta: "கலாச்சாரம்",
      hi: "संस्कृति",
      ml: "സംസ്കാരം",
    },
    subcategories: [],
  },
  {
    id: "lifestyle",
    names: {
      en: "Lifestyle",
      ta: "வாழ்க்கை முறை",
      hi: "जीवनशैली",
      ml: "ജീവിതശൈലി",
    },
    subcategories: [],
  },
  {
    id: "opinion",
    names: {
      en: "Opinion",
      ta: "கருத்து",
      hi: "राय",
      ml: "അഭിപ്രായം",
    },
    subcategories: [],
  },
  {
    id: "in-pictures",
    names: {
      en: "In Pictures",
      ta: "படங்களில்",
      hi: "तस्वीरों में",
      ml: "ചിത്രങ്ങളിൽ",
    },
    subcategories: [],
  },
  {
    id: "longform",
    names: {
      en: "Longform",
      ta: "விரிவான கட்டுரைகள்",
      hi: "विस्तृत लेख",
      ml: "വിശദമായ ലേഖനങ്ങൾ",
    },
    subcategories: [],
  },
];

const createSlug = (value) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function CategoryManager() {
  const { admin } = useAdmin();

  const isFullManager = [
    "super_admin",
    "chief_editor",
    "category_manager",
  ].includes(admin?.role);

  const canEditTranslations =
    isFullManager || admin?.role === "language_editor";

  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) return initialCategories;

      const parsed = JSON.parse(saved);

      if (!Array.isArray(parsed)) return initialCategories;

      return parsed.map((item) => {
        if (typeof item === "string") {
          const name = item.trim();

          return {
            id: createSlug(name),
            names: {
              en: name,
              ta: name,
              hi: name,
              ml: name,
            },
            subcategories: [],
          };
        }

        return {
          ...item,
          names: {
            en: item?.names?.en || item?.name || item?.label || "",
            ta: item?.names?.ta || "",
            hi: item?.names?.hi || "",
            ml: item?.names?.ml || "",
          },
          subcategories: Array.isArray(item?.subcategories)
            ? item.subcategories
            : [],
        };
      });
    } catch {
      return initialCategories;
    }
  });

  const [search, setSearch] = useState("");

  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [categoryForm, setCategoryForm] = useState(emptyNames);

  const [activeSubcategoryCategory, setActiveSubcategoryCategory] =
    useState(null);

  const [editingSubcategoryId, setEditingSubcategoryId] = useState(null);
  const [subcategoryForm, setSubcategoryForm] = useState(emptyNames);

  // Popup notification
  const [message, setMessage] = useState(null);

  // Custom delete confirmation popup
  const [deleteConfirmation, setDeleteConfirmation] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  }, [categories]);

  // Automatically close notification after 3 seconds
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  const showMessage = (text, type = "success") => {
    setMessage({
      text,
      type,
      id: Date.now(),
    });
  };

  const closeMessage = () => {
    setMessage(null);
  };

  const filteredCategories = categories.filter((category) => {
    const searchText = search.toLowerCase();

    return (
      category.names.en.toLowerCase().includes(searchText) ||
      Object.values(category.names).some((name) =>
        name.toLowerCase().includes(searchText)
      )
    );
  });

  const updateCategoryField = (language, value) => {
    setCategoryForm((previous) => ({
      ...previous,
      [language]: value,
    }));
  };

  const updateSubcategoryField = (language, value) => {
    setSubcategoryForm((previous) => ({
      ...previous,
      [language]: value,
    }));
  };

  const openAddCategory = () => {
    setEditingCategoryId(null);
    setCategoryForm(emptyNames);
    setShowCategoryForm(true);
  };

  const openEditCategory = (category) => {
    setEditingCategoryId(category.id);
    setCategoryForm({ ...emptyNames, ...category.names });
    setShowCategoryForm(true);
  };

  const saveCategory = (e) => {
    e.preventDefault();

    if (!categoryForm.en.trim()) {
      showMessage("Please enter the English category name.", "error");
      return;
    }

    if (languages.some(({ key }) => !categoryForm[key].trim())) {
      showMessage("Please enter all four language names.", "error");
      return;
    }

    if (editingCategoryId) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingCategoryId
            ? { ...category, names: categoryForm }
            : category
        )
      );

      showMessage("Category updated successfully.");
    } else {
      const id = createSlug(categoryForm.en);

      if (categories.some((category) => category.id === id)) {
        showMessage(
          "A category with this English name already exists.",
          "error"
        );
        return;
      }

      setCategories((previous) => [
        ...previous,
        {
          id,
          names: categoryForm,
          subcategories: [],
        },
      ]);

      showMessage("Category added successfully.");
    }

    setShowCategoryForm(false);
    setEditingCategoryId(null);
    setCategoryForm(emptyNames);
  };

  // Open custom confirmation popup for category deletion
  const deleteCategory = (categoryId) => {
    const category = categories.find(
      (item) => item.id === categoryId
    );

    if (!category) return;

    setDeleteConfirmation({
      type: "category",
      categoryId,
      title: "Delete Category?",
      name: category.names.en,
      description:
        "Are you sure you want to delete this category and all its subcategories?",
    });
  };

  const openAddSubcategory = (categoryId) => {
    setActiveSubcategoryCategory(categoryId);
    setEditingSubcategoryId(null);
    setSubcategoryForm(emptyNames);
  };

  const openEditSubcategory = (categoryId, subcategory) => {
    setActiveSubcategoryCategory(categoryId);
    setEditingSubcategoryId(subcategory.id);
    setSubcategoryForm({
      ...emptyNames,
      ...subcategory.names,
    });
  };

  const saveSubcategory = (e) => {
    e.preventDefault();

    if (!subcategoryForm.en.trim()) {
      showMessage("Please enter the English subcategory name.", "error");
      return;
    }

    if (languages.some(({ key }) => !subcategoryForm[key].trim())) {
      showMessage("Please enter all four language names.", "error");
      return;
    }

    const existingCategory = categories.find(
      (category) => category.id === activeSubcategoryCategory
    );

    if (
      !editingSubcategoryId &&
      existingCategory?.subcategories.some(
        (item) =>
          item.id ===
          `${activeSubcategoryCategory}-${createSlug(subcategoryForm.en)}`
      )
    ) {
      showMessage(
        "A subcategory with this English name already exists.",
        "error"
      );
      return;
    }

    setCategories((previous) =>
      previous.map((category) => {
        if (category.id !== activeSubcategoryCategory) {
          return category;
        }

        if (editingSubcategoryId) {
          return {
            ...category,
            subcategories: category.subcategories.map((subcategory) =>
              subcategory.id === editingSubcategoryId
                ? {
                    ...subcategory,
                    names: categoryForm === subcategoryForm
                      ? subcategoryForm
                      : subcategoryForm,
                  }
                : subcategory
            ),
          };
        }

        const id = `${category.id}-${createSlug(subcategoryForm.en)}`;

        return {
          ...category,
          subcategories: [
            ...category.subcategories,
            {
              id,
              names: subcategoryForm,
            },
          ],
        };
      })
    );

    showMessage(
      editingSubcategoryId
        ? "Subcategory updated successfully."
        : "Subcategory added successfully."
    );

    setActiveSubcategoryCategory(null);
    setEditingSubcategoryId(null);
    setSubcategoryForm(emptyNames);
  };

  // Open custom confirmation popup for subcategory deletion
  const deleteSubcategory = (categoryId, subcategoryId) => {
    const category = categories.find(
      (item) => item.id === categoryId
    );

    const subcategory = category?.subcategories.find(
      (item) => item.id === subcategoryId
    );

    if (!subcategory) return;

    setDeleteConfirmation({
      type: "subcategory",
      categoryId,
      subcategoryId,
      title: "Delete Subcategory?",
      name: subcategory.names.en,
      description: "Are you sure you want to delete this subcategory?",
    });
  };

  // Perform deletion only after confirmation
  const confirmDelete = () => {
    if (!deleteConfirmation) return;

    if (deleteConfirmation.type === "category") {
      const categoryId = deleteConfirmation.categoryId;

      setCategories((previous) =>
        previous.filter((category) => category.id !== categoryId)
      );

      showMessage("Category deleted successfully.");
    }

    if (deleteConfirmation.type === "subcategory") {
      const { categoryId, subcategoryId } = deleteConfirmation;

      setCategories((previous) =>
        previous.map((category) =>
          category.id === categoryId
            ? {
                ...category,
                subcategories: category.subcategories.filter(
                  (subcategory) => subcategory.id !== subcategoryId
                ),
              }
            : category
        )
      );

      showMessage("Subcategory deleted successfully.");
    }

    setDeleteConfirmation(null);
  };

  const cancelDelete = () => {
    setDeleteConfirmation(null);
  };

  const moveCategory = (index, direction) => {
    setCategories((previous) => {
      const updated = [...previous];
      const targetIndex = index + direction;

      if (targetIndex < 0 || targetIndex >= updated.length) {
        return previous;
      }

      [updated[index], updated[targetIndex]] = [
        updated[targetIndex],
        updated[index],
      ];

      return updated;
    });
  };

  const moveSubcategory = (categoryId, index, direction) => {
    setCategories((previous) =>
      previous.map((category) => {
        if (category.id !== categoryId) return category;

        const updated = [...category.subcategories];
        const targetIndex = index + direction;

        if (targetIndex < 0 || targetIndex >= updated.length) {
          return category;
        }

        [updated[index], updated[targetIndex]] = [
          updated[targetIndex],
          updated[index],
        ];

        return {
          ...category,
          subcategories: updated,
        };
      })
    );
  };

  if (!canEditTranslations) {
    return (
      <div className="p-8 text-center bg-white rounded-xl shadow">
        <h2 className="text-2xl font-bold text-red-700">
          Access Restricted
        </h2>

        <p className="text-gray-600 mt-2">
          Your admin role does not have permission to manage categories.
        </p>
      </div>
    );
  }

  const LanguageFields = ({
    values,
    onChange,
    englishReadOnly = false,
  }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {languages.map((language) => (
        <div key={language.key}>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {language.label} Name
          </label>

          <input
            type="text"
            value={values[language.key] || ""}
            onChange={(e) =>
              onChange(language.key, e.target.value)
            }
            readOnly={englishReadOnly && language.key === "en"}
            required
            placeholder={`Enter ${language.label} name`}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-red-700 read-only:bg-gray-100"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">

      {/* POPUP NOTIFICATION */}
      {message && (
        <div className="fixed top-5 right-5 z-[110] w-[calc(100%-2rem)] max-w-sm animate-in slide-in-from-right duration-300">
          <div
            className={`flex items-start gap-3 rounded-xl border p-4 shadow-xl ${
              message.type === "error"
                ? "bg-red-50 border-red-200 text-red-800"
                : "bg-green-50 border-green-200 text-green-800"
            }`}
          >
            <div className="flex-1">
              <p className="font-semibold text-sm">
                {message.type === "error" ? "Error" : "Success"}
              </p>

              <p className="text-sm mt-1">
                {message.text}
              </p>
            </div>

            <button
              type="button"
              onClick={closeMessage}
              className="text-xl leading-none opacity-70 hover:opacity-100"
              aria-label="Close notification"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION POPUP */}
      {deleteConfirmation && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onClick={cancelDelete}
        >
          <div
            className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-popup-title"
          >
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-red-100 text-red-700 mx-auto mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-7 h-7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v4m0 4h.01M10.3 3.86 1.82 18.5A2 2 0 0 0 3.55 21h16.9a2 2 0 0 0 1.73-2.5L13.7 3.86a2 2 0 0 0-3.4 0Z"
                />
              </svg>
            </div>

            <h2
              id="delete-popup-title"
              className="text-xl font-bold text-gray-900 text-center"
            >
              {deleteConfirmation.title}
            </h2>

            <p className="text-gray-600 text-sm text-center mt-3">
              {deleteConfirmation.description}
            </p>

            <p className="text-gray-800 font-semibold text-center mt-3">
              {deleteConfirmation.name}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-7">
              <button
                type="button"
                onClick={cancelDelete}
                className="flex-1 px-5 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 px-5 py-3 rounded-lg bg-red-700 text-white font-semibold hover:bg-red-800 transition"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">
            Admin Dashboard / Categories
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            Categories Manager
          </h1>

          <p className="text-gray-500 mt-2">
            Manage news categories and subcategories in four languages.
          </p>
        </div>

        {isFullManager && (
          <button
            type="button"
            onClick={openAddCategory}
            className="bg-red-800 hover:bg-red-900 text-white px-5 py-3 rounded-lg font-semibold"
          >
            + Add Category
          </button>
        )}
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Total Categories</p>
          <h2 className="text-3xl font-bold mt-2">
            {categories.length}
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Total Subcategories</p>
          <h2 className="text-3xl font-bold mt-2">
            {categories.reduce(
              (total, category) =>
                total + category.subcategories.length,
              0
            )}
          </h2>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Supported Languages</p>
          <h2 className="text-3xl font-bold mt-2">4</h2>
          <p className="text-xs text-gray-500 mt-1">
            English, Tamil, Hindi, Malayalam
          </p>
        </div>
      </div>

      {/* CATEGORY FORM */}
      {showCategoryForm && (
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              {editingCategoryId ? "Edit Category" : "Add New Category"}
            </h2>

            <button
              type="button"
              onClick={() => setShowCategoryForm(false)}
              className="text-gray-500 text-2xl"
              aria-label="Close category form"
            >
              ×
            </button>
          </div>

          <form onSubmit={saveCategory} className="space-y-5">
            <LanguageFields
              values={categoryForm}
              onChange={updateCategoryField}
              englishReadOnly={!isFullManager && !!editingCategoryId}
            />

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="bg-red-800 hover:bg-red-900 text-white px-6 py-3 rounded-lg font-semibold"
              >
                {editingCategoryId ? "Save Changes" : "Add Category"}
              </button>

              <button
                type="button"
                onClick={() => setShowCategoryForm(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SEARCH */}
      <div className="bg-white border rounded-xl p-4">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search categories by name or language..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-red-700"
        />
      </div>

      {/* CATEGORY LIST */}
      <div className="space-y-5">
        {filteredCategories.map((category) => {
          const originalIndex = categories.findIndex(
            (item) => item.id === category.id
          );

          return (
            <div
              key={category.id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
            >
              {/* CATEGORY HEADER */}
              <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-gray-50">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {category.names.en}
                  </h2>

                  <p className="text-sm text-gray-500 mt-2">
                    தமிழ்: {category.names.ta} | हिन्दी: {category.names.hi}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    മലയാളം: {category.names.ml}
                  </p>

                  <p className="text-xs text-gray-400 mt-2">
                    {category.subcategories.length} subcategories
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isFullManager && (
                    <>
                      <button
                        type="button"
                        onClick={() => moveCategory(originalIndex, -1)}
                        disabled={originalIndex === 0}
                        className="px-3 py-2 border rounded-lg text-sm disabled:opacity-30"
                      >
                        ↑ Up
                      </button>

                      <button
                        type="button"
                        onClick={() => moveCategory(originalIndex, 1)}
                        disabled={originalIndex === categories.length - 1}
                        className="px-3 py-2 border rounded-lg text-sm disabled:opacity-30"
                      >
                        ↓ Down
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => openEditCategory(category)}
                    className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold"
                  >
                    Edit
                  </button>

                  {isFullManager && (
                    <>
                      <button
                        type="button"
                        onClick={() => openAddSubcategory(category.id)}
                        className="px-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-semibold"
                      >
                        + Subcategory
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteCategory(category.id)}
                        className="px-4 py-2 bg-red-50 text-red-700 rounded-lg text-sm font-semibold hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* SUBCATEGORY FORM */}
              {activeSubcategoryCategory === category.id && (
                <div className="p-5 border-t bg-white">
                  <h3 className="font-bold text-lg mb-4">
                    {editingSubcategoryId
                      ? "Edit Subcategory"
                      : "Add Subcategory"}
                  </h3>

                  <form onSubmit={saveSubcategory} className="space-y-5">
                    <LanguageFields
                      values={subcategoryForm}
                      onChange={updateSubcategoryField}
                      englishReadOnly={!isFullManager && !!editingSubcategoryId}
                    />

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="bg-red-800 text-white px-5 py-3 rounded-lg font-semibold"
                      >
                        Save Subcategory
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveSubcategoryCategory(null);
                          setEditingSubcategoryId(null);
                          setSubcategoryForm(emptyNames);
                        }}
                        className="bg-gray-100 px-5 py-3 rounded-lg"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* SUBCATEGORY LIST */}
              <div className="p-5">
                <h3 className="font-bold text-gray-700 mb-4">
                  Subcategories
                </h3>

                {category.subcategories.length > 0 ? (
                  <div className="space-y-3">
                    {category.subcategories.map((subcategory, index) => (
                      <div
                        key={subcategory.id}
                        className="border rounded-lg p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-semibold text-gray-800">
                            {subcategory.names.en}
                          </p>

                          <p className="text-xs text-gray-500 mt-2">
                            தமிழ்: {subcategory.names.ta} | हिन्दी:{" "}
                            {subcategory.names.hi}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            മലയാളം: {subcategory.names.ml}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {isFullManager && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  moveSubcategory(category.id, index, -1)
                                }
                                disabled={index === 0}
                                className="px-3 py-2 border rounded-lg text-sm disabled:opacity-30"
                              >
                                ↑
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  moveSubcategory(category.id, index, 1)
                                }
                                disabled={
                                  index === category.subcategories.length - 1
                                }
                                className="px-3 py-2 border rounded-lg text-sm disabled:opacity-30"
                              >
                                ↓
                              </button>
                            </>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              openEditSubcategory(category.id, subcategory)
                            }
                            className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm"
                          >
                            Edit
                          </button>

                          {isFullManager && (
                            <button
                              type="button"
                              onClick={() =>
                                deleteSubcategory(category.id, subcategory.id)
                              }
                              className="px-3 py-2 bg-red-50 text-red-700 rounded-lg text-sm hover:bg-red-100"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">
                    No subcategories added yet.
                  </p>
                )}
              </div>
            </div>
          );
        })}

        {filteredCategories.length === 0 && (
          <div className="bg-white border rounded-xl p-10 text-center">
            <p className="text-gray-500">No categories found.</p>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-400">
        Changes are saved in this browser using localStorage. This is a
        frontend demonstration and does not synchronize categories between
        different users or devices.
      </p>
    </div>
  );
}

export default CategoryManager;
