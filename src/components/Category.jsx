// import React from "react";
// import { useParams } from "react-router-dom";
// import Card from "../components/Card";
// import { useZustandStore } from "../hooks/zustandStore";

// export default function Category() {
//   const { slug } = useParams();
//   const [categories] = useZustandStore();

//   const categoryData = categories.find((category) => category.slug === slug);

//   if (!categoryData) {
//     return (
//       <div className="text-center text-red-600 p-10">
//         <h1 className="text-2xl font-bold">Такого продукта нет </h1>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <div className="px-14 py- hidden lg:flex flex-col my-3">
//         <h1 className="text-3xl font-semibold mb-">
//           {categoryData.categoryName}
//         </h1>
//         <div className="flex justify-between gap-3 flex-wrap ">
//           {categoryData.products.map((product) => (
//             <Card product={product} key={product._id} />
//           ))}
//         </div>
//       </div>

//       <div className="px-14  lg:hidden flex-col justify-center flex">
//         <h1 className="text-3xl font-semibold mb-3">
//           {categoryData.categoryName}
//         </h1>
//         <div className="flex justify-center gap-4 flex-wrap">
//           {categoryData.products.map((product) => (
//             <Card product={product} key={product._id} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
