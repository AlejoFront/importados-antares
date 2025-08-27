import { useProducts } from 'submodules/admin/hooks';
import { FormBuilder, Table, Text, ConfirmModal } from 'shared/components';
import { Layout } from 'shared/components/templates';
import { ICategory } from 'shared/db/model'

import './products.page.scss';
export const Products = () => {

  const {
    handleProduct,
    categories,
    onDeleteCategoryById,
    setEditCategory,
    editCategory,
    isEdit,
    setIsEdit,
    categoryRowId,
    setCategoryRowId,
    categoryToDelete,
    setCategoryToDelete,
    loadingDelete,
    setLoadingDelete,
    successDelete,
    setSuccessDelete,
    errorDelete,
    setErrorDelete
  } = useProducts();

  return (
    <Layout headerTitle='Antares'>
      <div className="private-products">
        <Text className='private-products__title' component='h2' text='Productos' />
        <FormBuilder
          className='private-products__form'
          submitText={isEdit ? 'Actualizar Producto' : 'Agregar Producto'}
          onSubmit={handleProduct}
          initialData={editCategory || {}}
          fields={[
            { name: "name", label: "Nombre", type: "text", required: true, placeholder: "Ej: Sillas" },
            {
              name: "category", label: "Categoria", type: "select", required: true, placeholder: "Ej: Sillas",
              options: categories.map(cat => ({ label: cat.name, value: cat.id! })), isMulti: true,
            },
            { name: "description", label: "Descripción", type: "richtext", required: true },
            { name: "price", label: "Precio", type: "number", required: true, placeholder: "$ 000.000", maskCurrency: true },
            { name: "inventory", label: "Disponibles", type: "number", required: true, placeholder: "Ej: 2" },
            { name: "images", label: "Fotos", type: "file", required: true, multiple: true },
            { name: "colors", label: "Colores", type: "color", required: true, multiple: true }
          ]}
        />
        <Table
          className='private-products__table'
          data={categories as (ICategory & { id: string })[]}
          columns={[
            { key: "name", header: "Nombre" },
            // { key: "description", header: "Descripción" },
            // { key: "price", header: "Precio" },
            // { key: "inventory", header: "Disponibles" },
          ]}
          isEdit={isEdit}
          setIsEdit={setIsEdit}
          editRowId={categoryRowId}
          setEditRowId={setCategoryRowId}
          onEdit={(row) => setEditCategory(row)}
          onCancelEdit={() => setEditCategory(undefined)}
          onDelete={(row) => setCategoryToDelete(row)}
        />
        {categoryToDelete && (
          <ConfirmModal
            title="Eliminar"
            message={`¿Seguro que deseas eliminar "${categoryToDelete.name}"?`}
            onCancel={() => {
              if (!loadingDelete) {
                setErrorDelete(null);
                setCategoryToDelete(null);
              }
            }}
            loading={loadingDelete}
            success={successDelete}
            error={errorDelete}
            onConfirm={async () => {
              setLoadingDelete(true);
              setErrorDelete(null);
              onDeleteCategoryById(categoryToDelete)
                .then(() => {
                  setLoadingDelete(false);
                  setSuccessDelete(true);
                  setTimeout(() => {
                    setSuccessDelete(false);
                    setCategoryToDelete(null);
                  }, 2000);
                })
                .catch(() => {
                  setLoadingDelete(false);
                  setCategoryToDelete(null);
                })
            }}
          />
        )}
      </div>
    </Layout>
  );
};

export default Products;
