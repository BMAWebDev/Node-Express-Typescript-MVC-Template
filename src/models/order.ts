import db from './db';

interface OrderRow {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

class Order {
  private static table = 'orders';

  static query = db.select('*').from<OrderRow>(this.table);

  static getMany = async (limit = 30): Promise<OrderRow[]> => {
    // clone the query because it is mutable
    return await this.query.clone().limit(limit).orderBy('created_at', 'desc');
  };
}

export default Order;
