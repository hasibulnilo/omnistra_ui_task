import { motion } from "framer-motion";

export default function IntegrationCard({ item }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition cursor-pointer"
    >
      <div className="text-3xl mb-3">{item.icon}</div>
      <h3 className="text-lg font-semibold">{item.name}</h3>
      <p className="text-gray-500">{item.desc}</p>
    </motion.div>
  );
}