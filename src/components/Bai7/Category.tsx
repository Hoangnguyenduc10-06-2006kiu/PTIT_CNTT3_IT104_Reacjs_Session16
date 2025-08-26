import { Component } from "react";
import "./Category.css";
class Category extends Component {
  render() {
    return (
      <aside className="category">
        <h2>Danh mục</h2>
        <ul>
          <li>Điện thoại</li>
          <li>Laptop</li>
          <li>Phụ kiện</li>
        </ul>
      </aside>
    );
  }
}

export default Category;
