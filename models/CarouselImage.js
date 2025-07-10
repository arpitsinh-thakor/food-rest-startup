import mongoose from 'mongoose';

const carouselImageSchema = new mongoose.Schema(
  {
    public_id: { type: String, required: true },
    url: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.CarouselImage || mongoose.model('CarouselImage', carouselImageSchema);
