const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  titles: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    filename: { type: String, default: "listingimage" },
    url: {
      type: String,
      default:
        'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTIxNjM5ODQyMzUyMTYyOTU5OA==/original/649393a5-3bfb-48b6-9e2e-f0eb3b4e1724.jpeg?im_w=960',
    },
  },
  price: {
    type: Number,
  },
  location: {
    type: String,
  },
  country: {
    type: String,
  },
  reviews:[
    {
      type:Schema.Types.ObjectId,
      ref:"Review"
    }
  ]
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
