import { useProducts } from 'submodules/admin/hooks';
import { FormBuilder, Table, Text, ConfirmModal } from 'shared/components';
import { Layout } from 'shared/components/templates';
import { Product } from 'core/domain/entities';

import './products.page.scss';
export const Products = () => {

  const {
    categories,
    products,
    loading,
    handleProduct,
    editing,
    setEditing,
    onDeleteProductById,
    deleteState,
    resetDeleteState,
  } = useProducts();

  return (
    <Layout headerTitle='Antares'>
      <div className="private-products">
        <Text className='private-products__title' component='h2' text='Productos' />
        <FormBuilder
          className='private-products__form'
          submitText={editing.isEditing ? 'Actualizar Producto' : 'Agregar Producto'}
          onSubmit={handleProduct}
          initialData={editing.product || {}}
          fields={[
            { name: "name", label: "Nombre", type: "text", required: true, placeholder: "Ej: Sillas" },
            {
              name: "category", label: "Categoria", type: "select", required: true, placeholder: "Ej: Sillas",
              options: categories.map(cat => ({ label: cat.name, value: cat.id! })), isMulti: true,
            },
            { name: "description", label: "Descripción", type: "richtext", required: true },
            { name: "price", label: "Precio", type: "number", required: true, placeholder: "$ 000.000", maskCurrency: true },
            { name: "inventory", label: "Disponibles", type: "number", required: true, placeholder: "Ej: 2" },
            // { name: "image_principal", label: "Foto principal", type: "file", required: true },
            // { name: "image_secundary", label: "Foto segundaria", type: "file", required: true },
            // { name: "images", label: "Galeria", type: "file", required: false, multiple: true },
            { name: "colors", label: "Colores", type: "color", required: true, multiple: true }
          ]}
        />
        <Table
          className='private-products__table'
          data={products as (Product & { id: string })[]}
          columns={[
            { key: "name", header: "Nombre" },
            { key: "price", header: "Precio", isCurrency: true },
            { key: "inventory", header: "Disponibles" },
          ]}
          isLoading={loading}
          isEdit={editing.isEditing}
          setIsEdit={(value: any) =>
            setEditing({
              isEditing: value,
              product: value ? editing.product : undefined,
            })
          }
          editRowId={editing.product?.id ?? null}
          setEditRowId={(id) => {
            if (!id) {
              setEditing({ isEditing: false, product: undefined });
            }
          }}
          onEdit={(row) => setEditing({ isEditing: true, product: row })}
          onCancelEdit={() => setEditing({ isEditing: false, product: undefined })}
          onDelete={(row) => setEditing({ ...editing, product: row })}
        />
        {editing.product && !editing.isEditing && (
          <ConfirmModal
            title="Eliminar"
            message={`¿Seguro que deseas eliminar "${editing.product.name}"?`}
            onCancel={() => {
              if (!deleteState.loading) {
                resetDeleteState();
                setEditing({ ...editing, product: undefined });
              }
            }}
            loading={deleteState.loading}
            success={deleteState.success}
            error={deleteState.error}
            onConfirm={async () => {
              try {
                await onDeleteProductById(editing.product!);
                setTimeout(() => {
                  resetDeleteState();
                  setEditing({ ...editing, product: undefined });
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

export default Products;
