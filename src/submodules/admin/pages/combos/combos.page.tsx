import { useCombos } from 'submodules/admin/hooks';
import { FormBuilder, Table, Text, ConfirmModal } from 'shared/components';
import { Layout } from 'shared/components/templates';
import { Combo } from 'core/domain/entities';

import './combos.page.scss';
export const Combos = () => {

  const {
    combos,
    products,
    loading,
    handleCombo,
    editing,
    setEditing,
    onDeleteComboById,
    deleteState,
    resetDeleteState,
  } = useCombos();

  return (
    <Layout headerTitle='Antares'>
      <div className="private-combos">
        <Text className='private-combos__title' component='h2' text='Combos / Promociones' />
        <FormBuilder
          className='private-combos__form'
          submitText={editing.isEditing ? 'Actualizar Producto' : 'Agregar Producto'}
          onSubmit={handleCombo}
          initialData={editing.product || {}}
          fields={[
            { name: 'name', label: 'Nombre del combo', type: 'text', placeholder: 'Ej: Combo mesa con sillas', required: true },
            { name: "totalPrice", label: "Precio", type: "number", required: true, placeholder: "$ 000.000", maskCurrency: true },
            { name: "gallery", label: "Galeria", type: "file", required: false, multiple: true },
            {
              name: 'products',
              label: 'Productos incluidos',
              type: 'array',
              itemFields: [
                {
                  name: 'id', label: 'Producto', type: 'select', required: true, placeholder: 'Ej: Sillas',
                  options: products.map(p => ({ label: p.name, value: p.id! })), isMulti: false,
                },
                {
                  name: 'quantity',
                  label: 'Cantidad',
                  type: 'number',
                  placeholder: 'Ej: 12',
                  required: true,
                }
              ]
            }
          ]}
        />
        <Table
          className='private-combos__table'
          data={combos as (Combo & { id: string })[]}
          columns={[
            { key: 'name', header: 'Nombre' },
            { key: 'totalPrice', header: 'Precio', isCurrency: true },
          ]}
          subKey='products'
          subColumns={[
            { key: "product.name", label: "Producto" },
            { key: "quantity", label: "Cantidad" },
            // { key: "product.inventory", label: "Disponibles" },
            { key: "product.colors", label: "Colors" },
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
                await onDeleteComboById(editing.product!);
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

export default Combos;
