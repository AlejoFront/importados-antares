import { useCategories } from 'submodules/admin/hooks';
import { FormBuilder, Table, Text, ConfirmModal } from 'shared/components';
import { Layout } from 'shared/components/templates';
import { ICategory } from 'shared/db/model'

import './categories.page.scss';
export const Categories = () => {

  const {
    handleCategory,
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
  } = useCategories();

  return (
    <Layout headerTitle='Antares'>
      <div className="categories">
        <Text className='categories__title' component='h2' text='categorias' />
        <FormBuilder
          className='categories__form'
          submitText={isEdit ? 'Actualizar Categoria' : 'Agregar Categoria'}
          onSubmit={handleCategory}
          initialData={editCategory || {}}
          fields={[
            { name: "name", label: "Nombre", type: "text", required: true, placeholder: "Ej: Sillas" },
            { name: "iconClass", label: "Icono", type: "text", placeholder: "fas fa-chair" },
          ]}
        />
        <Table
          className='categories__table'
          data={categories as (ICategory & { id: string })[]}
          columns={[
            { key: "name", header: "Nombre" }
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

export default Categories;
