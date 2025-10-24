import axios from "axios";
import { motion } from "motion/react";
import React, { useState } from "react";
import { useEffect } from "react";
import { FcBusinessman } from "react-icons/fc";
import { Link } from "react-router";
const FeatureFoods = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(
        "https://mission-scic11-server-template-ecru.vercel.app/feature-food"
      )
      .then((res) => {
        setFoods(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);
  return (
    <div className="min-h-screen mt-20">
      <motion.h2
        animate={{
          color: ["#ff5733", "#33ff33", "#8a33ff"],
          transition: { duration: 2, repeat: Infinity },
        }}
        className="text-center text-3xl font-bold"
      >
        Feature Foods
      </motion.h2>
      {loading && (
        <div className="flex justify-center py-10">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}

      {!loading && (
        <>
          {foods.length === 0 ? (
            <div className="text-center space-y-4">
              <p className="text-gray-500 text-xl">No feature foods yet.</p>
              <Link to="/add-food" className="btn btn-primary w-sm">
                Add Food
              </Link>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {foods.map((food) => (
                  <div
                    key={food._id}
                    className="group bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative">
                      <img
                        src={
                          food?.img ||
                          "https://i.ibb.co/3fJ0vDf/default-food.jpg"
                        }
                        alt={food.name || "Food Image"}
                        className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                      />

                      <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                        {food.status}
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        🍱 {food.name}
                      </h3>

                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        ⏳ <span className="font-medium">{food.date}</span>
                      </p>

                      <div className="flex items-center justify-between pt-3">
                        <span className="text-xs text-gray-500 italic">
                          Shared by: {food.donorName || "Unknown"}
                        </span>

                        <Link
                          to={`/details/${food._id}`}
                          className="px-3 py-1.5 bg-green-500 text-white text-sm rounded-lg font-medium hover:bg-green-600 transition"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center px-2">
                <Link className="btn btn-primary w-full" to="/available-food">
                  See All
                </Link>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default FeatureFoods;
