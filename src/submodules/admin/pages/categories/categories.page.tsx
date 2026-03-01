import { useCategories } from 'submodules/admin/hooks';
import { FormBuilder, Table, Text, ConfirmModal } from 'shared/components';
import { Layout } from 'shared/components/templates';
import { Category } from 'core/domain/entities';

import './categories.page.scss';
export const Categories = () => {

  const {
    categories,
    loading,
    handleCategory,
    onDeleteCategoryById,
    editing,
    setEditing,
    deleteState,
    resetDeleteState
  } = useCategories();

  return (
    <Layout headerTitle='Antares'>
      <div className="categories">
        <Text className='categories__title' component='h2' text='categorias' />
        <FormBuilder
          className='categories__form'
          submitText={editing.isEditing ? 'Actualizar Categoria' : 'Agregar Categoria'}
          onSubmit={handleCategory}
          initialData={editing.category || {}}
          fields={[
            { name: "name", label: "Nombre", type: "text", required: true, placeholder: "Ej: Sillas" },
            // { name: "iconClass", label: "Icono", type: "text", placeholder: "fas fa-chair" },
          ]}
        />
        <Table
          className='categories__table'
          data={categories as (Category & { id: string })[]}
          columns={[
            { key: "name", header: "Nombre" }
          ]}
          isLoading={loading}
          isEdit={editing.isEditing}
          setIsEdit={(value: any) =>
            setEditing({
              isEditing: value,
              category: value ? editing.category : undefined,
            })
          }
          editRowId={editing.category?.id ?? null}
          setEditRowId={(id) => {
            if (!id) {
              setEditing({ isEditing: false, category: undefined });
            }
          }}
          onEdit={(row) => setEditing({ isEditing: true, category: row })}
          onCancelEdit={() => setEditing({ isEditing: false, category: undefined })}
          onDelete={(row) => setEditing({ ...editing, category: row })}
        />
        {editing.category && !editing.isEditing && (
          <ConfirmModal
            title="Eliminar"
            message={`¿Seguro que deseas eliminar "${editing.category.name}"?`}
            onCancel={() => {
              if (!deleteState.loading) {
                resetDeleteState();
                setEditing({ ...editing, category: undefined });
              }
            }}
            loading={deleteState.loading}
            success={deleteState.success}
            error={deleteState.error}
            onConfirm={async () => {
              try {
                await onDeleteCategoryById(editing.category!);
                setTimeout(() => {
                  resetDeleteState();
                  setEditing({ ...editing, category: undefined });
                }, 2000);

              } catch {

              }
            }}
          />
        )}
      </div>
    </Layout>
  );
};

export default Categories;
