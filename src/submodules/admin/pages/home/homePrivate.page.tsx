import { Layout } from 'shared/components/templates';
import { useHome } from 'submodules/admin/hooks';
import { StatCard } from 'shared/components';
import { formatCurrency } from 'shared/utils';
import './homePrivate.page.scss'

export const HomePrivate = () => {
  const {
    products,
    categories,
    combos,
    productsByCategory
  } = useHome();

  return (
    <Layout headerTitle="Antares">
      <div className="private-dashboard">
        <h1 className="private-dashboard__title">Dashboard</h1>
        <section className='private-dashboard__cards'>
          <StatCard
            title='Productos'
            value={products.length}
            description="Cantidad de productos registrados"
          />
          <StatCard
            title='Categorias'
            value={categories.length}
            description="Cantidad de categorias registradas"
          />
          <StatCard title="Productos por categoría">
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid #333" }}>
                  <th style={{ padding: "8px" }}>Categoría</th>
                  <th style={{ padding: "8px" }}>Cantidad</th>
                  <th style={{ padding: "8px" }}>Productos</th>
                </tr>
              </thead>
              <tbody>
                {productsByCategory.map((cat: any) => (
                  <tr key={cat.name} style={{ borderBottom: "1px solid #222" }}>
                    <td style={{ padding: "8px", fontWeight: 600 }}>{cat.name}</td>
                    <td style={{ padding: "8px", textAlign: "center" }}>{cat.value}</td>
                    <td style={{ padding: "8px", color: "#bbb" }}>
                      {cat.products.length > 0 ? cat.products.join(", ") : "Sin productos"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </StatCard>
          <StatCard title="Listado de Combos">
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid #333" }}>
                  <th style={{ padding: "8px" }}>Combo</th>
                  <th style={{ padding: "8px" }}>Productos</th>
                  <th style={{ padding: "8px" }}>Cantidad</th>
                  <th style={{ padding: "8px" }}>Precio Total</th>
                </tr>
              </thead>
              <tbody>
                {combos.map(combo => (
                  <tr key={combo.id} style={{ borderBottom: "1px solid #222" }}>
                    {/* Nombre del combo */}
                    <td style={{ padding: "8px", fontWeight: 600 }}>{combo.name}</td>

                    {/* Nombres de productos */}
                    <td style={{ padding: "8px" }}>
                      {combo.products.map(cp => cp.product.name).join(", ")}
                    </td>

                    {/* Cantidades de productos */}
                    <td style={{ padding: "8px" }}>
                      {combo.products.map(cp => cp.quantity).join(", ")}
                    </td>

                    {/* Precio total */}
                    <td style={{ padding: "8px", fontWeight: 600 }}>
                      {formatCurrency(combo.totalPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </StatCard>

        </section>
      </div>
    </Layout>
  );
};

export default HomePrivate;
