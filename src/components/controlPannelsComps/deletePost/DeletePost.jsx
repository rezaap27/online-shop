import React, { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import style from "./deletePost.module.css";

// Redux
import {
  getPosts,
  selectAllItems,
  selectItemsStatus,
} from "../../../redux/features/allItemsSlice";
import {
  deletePosts,
  changePosts,
} from "../../../redux/features/allItemsSlice";

export default function AdvancedDeletePost() {
  const dispatch = useDispatch();
  const allProducts = useSelector(selectAllItems) || [];
  const status = useSelector(selectItemsStatus);
  console.log(allProducts);
  // ==================== State ====================
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("title");
  const [sortOrder, setSortOrder] = useState("asc");
  const [selectedIds, setSelectedIds] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const itemsPerPage = 10;

  // ==================== Filtered & Sorted Data ====================
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...allProducts];

    // Search
    if (searchValue.trim()) {
      const query = searchValue.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(query));
    }

    // Sort
    result.sort((a, b) => {
      let valA =
        sortBy === "price"
          ? a.colors?.[0]?.price || 0
          : sortBy === "inventory"
            ? a.colors?.[0]?.inventory || 0
            : a[sortBy];
      let valB =
        sortBy === "price"
          ? b.colors?.[0]?.price || 0
          : sortBy === "inventory"
            ? b.colors?.[0]?.inventory || 0
            : b[sortBy];

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [allProducts, searchValue, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const currentProducts = filteredAndSortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // ==================== Handlers ====================
  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === currentProducts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(currentProducts.map((p) => p.id));
    }
  };

  // Delete single product
  const handleDelete = (id) => {
    if (window.confirm("آیا از حذف این محصول مطمئن هستید؟")) {
      dispatch(deletePosts(id));
    }
  };

  // Bulk Delete
  const deleteSelected = async () => {
    if (selectedIds.length === 0) return;
    if (!window.confirm(`آیا ${selectedIds.length} محصول انتخاب شده حذف شود؟`))
      return;

    setIsSaving(true);
    for (const id of selectedIds) {
      await dispatch(deletePosts(id));
    }
    setSelectedIds([]);
    setIsSaving(false);
  };

  // Open Edit Modal
  const openEditModal = (product) => {
    setEditingProduct({ ...product });
  };

  // Update color field in modal
  const saveColorEdit = (colorIndex, updatedColor) => {
    if (!editingProduct) return;
    const newColors = [...editingProduct.colors];
    newColors[colorIndex] = { ...newColors[colorIndex], ...updatedColor };

    setEditingProduct((prev) => ({ ...prev, colors: newColors }));
  };

  // Save edited product to API
  const saveProductEdit = async () => {
    if (!editingProduct) return;

    setIsSaving(true);
    await dispatch(
      changePosts({
        id: editingProduct.id,
        updatedData: editingProduct,
      }),
    );
    setEditingProduct(null);
    setIsSaving(false);
  };
  // refresh page
  const refreshPage = async () => {
    if (status !== "loading") {
      dispatch(getPosts());
    }
  };

  return (
    <div className={style.deletePostWrapper}>
      <div className={style.DPWHeader}>
        <input
          type="text"
          placeholder="جستجوی عنوان محصول..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />

        <div className={style.actions}>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="title">مرتب بر اساس نام</option>
            <option value="price">مرتب بر اساس قیمت</option>
            <option value="inventory">مرتب بر اساس موجودی</option>
          </select>

          <button
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          >
            {sortOrder === "asc" ? "↑ صعودی" : "↓ نزولی"}
          </button>

          <button
            onClick={deleteSelected}
            disabled={selectedIds.length === 0 || isSaving}
          >
            حذف انتخاب شده‌ها ({selectedIds.length})
          </button>
          <button onClick={refreshPage} disabled={status === "loading"}>
            {status === "loading" ? "در حال بروزرسانی" : "بروزرسانی لیست"}
          </button>
        </div>
      </div>

      {/* Table */}
      <div className={style.tableContainer}>
        <table className={style.productTable}>
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  onChange={toggleSelectAll}
                  checked={
                    selectedIds.length === currentProducts.length &&
                    currentProducts.length > 0
                  }
                />
              </th>
              <th>عنوان محصول</th>
              <th>دسته‌بندی</th>
              <th>تعداد رنگ</th>
              <th>عملیات</th>
            </tr>
          </thead>
          <tbody>
            {currentProducts.map((product) => (
              <tr key={product.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(product.id)}
                    onChange={() => toggleSelect(product.id)}
                  />
                </td>
                <td>
                  <Link to="/product" state={{ item: product }}>
                    {product.title}
                  </Link>
                </td>
                <td>{product.category}</td>
                <td>{product.colors?.length || 0}</td>
                <td>
                  <button
                    className={style.editButton}
                    onClick={() => openEditModal(product)}
                  >
                    ویرایش
                  </button>
                  <button
                    className={style.deleteButton}
                    onClick={() => handleDelete(product.id)}
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className={style.pagination}>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          قبلی
        </button>
        <span>
          صفحه {currentPage} از {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          بعدی
        </button>
      </div>

      {/* Edit Modal */}
      {editingProduct && (
        <div className={style.modal}>
          <div className={style.modalContent}>
            <h3>{editingProduct.title}</h3>

            <div className={style.editingModelTitles}>
              <p>رنگ</p>
              <p>قیمت</p>
              <p>موجودی</p>
              <p>تخفیف</p>
            </div>

            {editingProduct.colors.map((color, index) => (
              <div key={index} className={style.colorEditRow}>
                <div
                  className={style.colorPreview}
                  style={{ background: color.color }}
                />
                <input
                  type="number"
                  defaultValue={color.price}
                  onChange={(e) =>
                    saveColorEdit(index, { price: Number(e.target.value) })
                  }
                />
                <input
                  type="number"
                  defaultValue={color.inventory}
                  onChange={(e) =>
                    saveColorEdit(index, { inventory: Number(e.target.value) })
                  }
                />
                <input
                  type="number"
                  defaultValue={color.discount}
                  onChange={(e) =>
                    saveColorEdit(index, { discount: Number(e.target.value) })
                  }
                />
              </div>
            ))}

            <div className={style.modalButtons}>
              <button onClick={saveProductEdit} disabled={isSaving}>
                {isSaving ? "در حال ذخیره..." : "ذخیره تغییرات"}
              </button>
              <button onClick={() => setEditingProduct(null)}>انصراف</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
