import { useProducts } from 'submodules/admin/hooks';
import { FormBuilder, Table, Text, ConfirmModal } from 'shared/components';
import { Layout } from 'shared/components/templates';
import { IProduct } from 'shared/db/model'

import './products.page.scss';
export const Products = () => {

  const {
    handleProduct,
    categories,
    products,
    onDeleteProductById,
    setEditProduct,
    editProduct,
    isEdit,
    setIsEdit,
    productRowId,
    setProductRowId,
    productToDelete,
    setProductToDelete,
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
          initialData={editProduct || {}}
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
          data={products as (IProduct & { id: string })[]}
          columns={[
            { key: "name", header: "Nombre" },
            // { key: "description", header: "Descripción" },
            // { key: "price", header: "Precio" },
            // { key: "inventory", header: "Disponibles" },
          ]}
          isLoading={false}
          isEdit={isEdit}
          setIsEdit={setIsEdit}
          editRowId={productRowId}
          setEditRowId={setProductRowId}
          onEdit={(row) => setEditProduct(row)}
          onCancelEdit={() => setEditProduct(undefined)}
          onDelete={(row) => setProductToDelete(row)}
        />
        {productToDelete && (
          <ConfirmModal
            title="Eliminar"
            message={`¿Seguro que deseas eliminar "${productToDelete.name}"?`}
            onCancel={() => {
              if (!loadingDelete) {
                setErrorDelete(null);
                setProductToDelete(null);
              }
            }}
            loading={loadingDelete}
            success={successDelete}
            error={errorDelete}
            onConfirm={async () => {
              setLoadingDelete(true);
              setErrorDelete(null);
              onDeleteProductById(productToDelete)
                .then(() => {
                  setLoadingDelete(false);
                  setSuccessDelete(true);
                  setTimeout(() => {
                    setSuccessDelete(false);
                    setProductToDelete(null);
                  }, 2000);
                })
                .catch(() => {
                  setLoadingDelete(false);
                  setProductToDelete(null);
                })
            }}
          />
        )}
      </div>
    </Layout>
  );
};

export default Products;
