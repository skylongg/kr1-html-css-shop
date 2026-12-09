import { formatPrice } from '../../utils/format.js';

// Table rows: title of the row and how to show the value.
const ROWS = [
  { title: 'Цена', value: (product) => formatPrice(product.price) },
  { title: 'Цена без скидки', value: (product) => (product.oldPrice ? formatPrice(product.oldPrice) : '—') },
  { title: 'Категория', value: (product) => product.category },
  { title: 'Рейтинг', value: (product) => product.rating + ' из 5' },
  { title: 'Гарантия', value: (product) => product.warranty + ' мес.' },
  { title: 'Наличие', value: (product) => (product.isAvailable ? 'В наличии' : 'Нет в наличии') },
];

// Comparison table: one column for each product.
// The lowest price and the highest rating are highlighted.
export default function CompareTable({ products, onRemove }) {
  const minPrice = Math.min(...products.map((product) => product.price));
  const maxRating = Math.max(...products.map((product) => product.rating));

  function isBest(row, product) {
    return (row.title === 'Цена' && product.price === minPrice)
      || (row.title === 'Рейтинг' && product.rating === maxRating);
  }

  return (
    <div className="table-wrapper">
      <table className="product-table compare-table">
        <caption className="product-table__caption">Лучшая цена и рейтинг выделены цветом</caption>
        <thead>
          <tr>
            <th className="product-table__head" scope="col">Параметр</th>
            {products.map((product) => (
              <th className="product-table__head" scope="col" key={product.id}>{product.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="product-table__row">
            <th className="product-table__cell product-table__cell--name" scope="row">Фото</th>
            {products.map((product) => (
              <td className="product-table__cell" key={product.id}>
                <img className="compare-table__image" src={product.image} alt={product.alt} width="120" height="90" />
              </td>
            ))}
          </tr>
          {ROWS.map((row) => (
            <tr className="product-table__row" key={row.title}>
              <th className="product-table__cell product-table__cell--name" scope="row">{row.title}</th>
              {products.map((product) => (
                <td className={'product-table__cell' + (isBest(row, product) ? ' compare-table__best' : '')} key={product.id}>
                  {row.value(product)}
                </td>
              ))}
            </tr>
          ))}
          <tr className="product-table__row">
            <th className="product-table__cell product-table__cell--name" scope="row">Действие</th>
            {products.map((product) => (
              <td className="product-table__cell" key={product.id}>
                <button className="button button--secondary" type="button" onClick={() => onRemove(product.id)}>
                  Убрать
                </button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
