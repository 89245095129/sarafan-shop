import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const HomePage: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Hero секция */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16 bg-gradient-to-r from-primary-50 to-blue-50 rounded-3xl"
      >
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Добро пожаловать в Sarafan Market
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Лучшие товары по лучшим ценам
        </p>
        <Link to="/products" className="btn-primary inline-block">
          Начать покупки
        </Link>
      </motion.section>

      {/* Преимущества */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: "Бесплатная доставка",
            description: "При заказе от 3000 ",
            icon: ""
          },
          {
            title: "Гарантия качества",
            description: "Все товары сертифицированы",
            icon: ""
          },
          {
            title: "Поддержка 24/7",
            description: "Всегда на связи",
            icon: ""
          }
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card p-6 text-center"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.description}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default HomePage;
