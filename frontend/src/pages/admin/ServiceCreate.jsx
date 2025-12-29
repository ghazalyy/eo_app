import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Upload, ArrowLeft } from "lucide-react";
import api from "../../api/axios";

const ServiceCreate = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();

  const handleUploadImage = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data.data.url;
  };

  const onSubmit = async (data) => {
    setIsUploading(true);
    try {
      let imageUrl = "";
      if (data.image[0]) {
        imageUrl = await handleUploadImage(data.image[0]);
      }

      await api.post("/admin/services", {
        name: data.name,
        price: parseFloat(data.price),
        description: data.description,
        image_url: imageUrl,
      });

      navigate("/admin/services");
    } catch (error) {
      console.error(error);
      alert("Failed to create service");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-gray-500 hover:text-gray-800 mb-6 transition"
      >
        <ArrowLeft size={20} className="mr-2" /> Back to List
      </button>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Create New Service</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Service Name</label>
            <input
              type="text"
              {...register("name", { required: "Service name is required" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="e.g. Platinum Wedding Package"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (Rp)</label>
            <input
              type="number"
              {...register("price", { required: "Price is required", min: 0 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="5000000"
            />
            {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              rows="4"
              {...register("description")}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Include details about this package..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Cover Image</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition cursor-pointer">
              <input 
                type="file" 
                accept="image/*"
                {...register("image", { required: "Image is required" })}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <div className="mt-2 text-xs text-gray-400">JPG, PNG, JPEG up to 5MB</div>
            </div>
            {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isUploading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-blue-300 flex justify-center items-center gap-2"
          >
            {isUploading ? "Uploading..." : <><Upload size={18} /> Save Service</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ServiceCreate;