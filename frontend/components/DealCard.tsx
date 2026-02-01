"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type Deal = {
  _id: string;
  title: string;
  description: string;
  category: string;
  isLocked: boolean;
};

export default function DealCard({ deal }: { deal: Deal }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="rounded-2xl p-6 bg-white border border-gray-200 shadow-md"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        {deal.title}
      </h2>

      <p className="text-gray-700 mb-4">
        {deal.description}
      </p>

      <span className="inline-block mb-4 text-sm px-3 py-1 rounded-full
                       bg-gray-100 text-gray-800">
        {deal.category}
      </span>

      <div className="flex items-center justify-between">
        {deal.isLocked ? (
          <span className="text-red-600 font-semibold">
            🔒 Locked
          </span>
        ) : (
          <span className="text-green-600 font-semibold">
            ✅ Available
          </span>
        )}

        <Link
          href={`/deals/${deal._id}`}
          className="text-blue-600 font-semibold hover:underline"
        >
          View →
        </Link>
      </div>
    </motion.div>
  );
}
