import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Sarafan Market</h3>
            <p className="text-gray-400">Лучший магазин для ваших покупок</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Навигация</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/products" className="hover:text-white transition">Товары</Link></li>
              <li><Link to="/categories" className="hover:text-white transition">Категории</Link></li>
              <li><Link to="/about" className="hover:text-white transition">О нас</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Помощь</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/contact" className="hover:text-white transition">Контакты</Link></li>
              <li><Link to="/delivery" className="hover:text-white transition">Доставка</Link></li>
              <li><Link to="/returns" className="hover:text-white transition">Возврат</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@sarafan.ru</li>
              <li>Тел: +7 (999) 123-45-67</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Sarafan Market. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// Добавляем Link если не импортирован
import { Link } from "react-router-dom";
