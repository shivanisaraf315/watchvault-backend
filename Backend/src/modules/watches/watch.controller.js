// // const { supabaseAdmin } = require("../../config/supabase");

// // exports.createWatch = async (req, res) => {
// //   try {
// //     const { name, brand, price, description } = req.body;
// //     const file = req.file;

// //     if (!file) {
// //       return res.status(400).json({ message: "Image is required" });
// //     }

// //     const fileName = `${Date.now()}-${file.originalname}`;

// //     const { error: uploadError } = await supabaseAdmin.storage
// //       .from(process.env.SUPABASE_STORAGE_BUCKET)
// //       .upload(fileName, file.buffer, {
// //         contentType: file.mimetype,
// //       });

// //     if (uploadError) {
// //       return res.status(500).json({ error: uploadError.message });
// //     }

// //     const { data } = supabaseAdmin.storage
// //       .from(process.env.SUPABASE_STORAGE_BUCKET)
// //       .getPublicUrl(fileName);

// //     const imageUrl = data.publicUrl;

// //     const { data: insertedWatch, error } = await supabaseAdmin
// //       .from("watches")
// //       .insert([
// //         {
// //           name,
// //           brand,
// //           price,
// //           description,
// //           image_url: imageUrl,
// //           vendor_id: req.user.id,
// //         },
// //       ])
// //       .select();

// //     if (error) {
// //       return res.status(500).json({ error: error.message });
// //     }

// //     res.status(201).json(insertedWatch);
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // };

// // exports.getAllWatches = async (req, res) => {
// //   const { data, error } = await supabaseAdmin
// //     .from("watches")
// //     .select("*")
// //     .order("created_at", { ascending: false });

// //   if (error) {
// //     return res.status(500).json({ error: error.message });
// //   }

// //   res.json(data);
// // };



// const { supabaseAdmin } = require("../../config/supabase");

// /*
// ==================================================
// CREATE WATCH (Vendor Only)
// ==================================================
// */
// exports.createWatch = async (req, res) => {
//   try {
//     const { name, brand, price, description } = req.body;
//     const file = req.file;

//     if (!name || !brand || !price || !description) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     if (!file) {
//       return res.status(400).json({ message: "Image is required" });
//     }

//     if (price < 0) {
//       return res.status(400).json({ message: "Price cannot be negative" });
//     }

//     const fileName = `${Date.now()}-${file.originalname}`;

//     // Upload to Supabase Storage
//     const { error: uploadError } = await supabaseAdmin.storage
//       .from(process.env.SUPABASE_STORAGE_BUCKET)
//       .upload(fileName, file.buffer, {
//         contentType: file.mimetype,
//       });

//     if (uploadError) {
//       return res.status(500).json({ error: uploadError.message });
//     }

//     const { data } = supabaseAdmin.storage
//       .from(process.env.SUPABASE_STORAGE_BUCKET)
//       .getPublicUrl(fileName);

//     const imageUrl = data.publicUrl;

//     // Insert into DB
//     const { data: insertedWatch, error } = await supabaseAdmin
//       .from("watches")
//       .insert([
//         {
//           name,
//           brand,
//           price,
//           description,
//           image_url: imageUrl,
//           vendor_id: req.user.id,
//         },
//       ])
//       .select()
//       .single();

//     if (error) {
//       return res.status(500).json({ error: error.message });
//     }

//     res.status(201).json(insertedWatch);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// /*
// ==================================================
// GET ALL WATCHES (Public)
// ==================================================
// */
// exports.getAllWatches = async (req, res) => {
//   const { data, error } = await supabaseAdmin
//     .from("watches")
//     .select("*")
//     .order("created_at", { ascending: false });

//   if (error) {
//     return res.status(500).json({ error: error.message });
//   }

//   res.json(data);
// };

// /*
// ==================================================
// GET VENDOR WATCHES (Vendor Dashboard)
// ==================================================
// */
// exports.getVendorWatches = async (req, res) => {
//   const { data, error } = await supabaseAdmin
//     .from("watches")
//     .select("*")
//     .eq("vendor_id", req.user.id)
//     .order("created_at", { ascending: false });

//   if (error) {
//     return res.status(500).json({ error: error.message });
//   }

//   res.json(data);
// };

// /*
// ==================================================
// UPDATE WATCH (Vendor Ownership Required)
// ==================================================
// */
// exports.updateWatch = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, brand, price, description } = req.body;
//     const file = req.file;

//     // Check if watch belongs to vendor
//     const { data: existingWatch, error: fetchError } = await supabaseAdmin
//       .from("watches")
//       .select("*")
//       .eq("id", id)
//       .single();

//     if (fetchError || !existingWatch) {
//       return res.status(404).json({ message: "Watch not found" });
//     }

//     if (existingWatch.vendor_id !== req.user.id) {
//       return res.status(403).json({ message: "Not authorized" });
//     }

//     let imageUrl = existingWatch.image_url;

//     // If new image uploaded
//     if (file) {
//       const fileName = `${Date.now()}-${file.originalname}`;

//       const { error: uploadError } = await supabaseAdmin.storage
//         .from(process.env.SUPABASE_STORAGE_BUCKET)
//         .upload(fileName, file.buffer, {
//           contentType: file.mimetype,
//         });

//       if (uploadError) {
//         return res.status(500).json({ error: uploadError.message });
//       }

//       const { data } = supabaseAdmin.storage
//         .from(process.env.SUPABASE_STORAGE_BUCKET)
//         .getPublicUrl(fileName);

//       imageUrl = data.publicUrl;
//     }

//     const { data: updatedWatch, error } = await supabaseAdmin
//       .from("watches")
//       .update({
//         name: name || existingWatch.name,
//         brand: brand || existingWatch.brand,
//         price: price || existingWatch.price,
//         description: description || existingWatch.description,
//         image_url: imageUrl,
//       })
//       .eq("id", id)
//       .select()
//       .single();

//     if (error) {
//       return res.status(500).json({ error: error.message });
//     }

//     res.json(updatedWatch);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// /*
// ==================================================
// DELETE WATCH (Vendor Ownership Required)
// ==================================================
// */
// exports.deleteWatch = async (req, res) => {
//   const { id } = req.params;

//   const { data: existingWatch, error: fetchError } = await supabaseAdmin
//     .from("watches")
//     .select("*")
//     .eq("id", id)
//     .single();

//   if (fetchError || !existingWatch) {
//     return res.status(404).json({ message: "Watch not found" });
//   }

//   if (existingWatch.vendor_id !== req.user.id) {
//     return res.status(403).json({ message: "Not authorized" });
//   }

//   const { error } = await supabaseAdmin
//     .from("watches")
//     .delete()
//     .eq("id", id);

//   if (error) {
//     return res.status(500).json({ error: error.message });
//   }

//   res.json({ message: "Watch deleted successfully" });
// };
// /*
// ==================================================
// GET SINGLE WATCH BY ID (Public)
// ==================================================
// */
// exports.getWatchById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const { data, error } = await supabaseAdmin
//       .from("watches")
//       .select("*")
//       .eq("id", id)
//       .single();

//     if (error || !data) {
//       return res.status(404).json({ message: "Watch not found" });
//     }

//     res.json(data);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

'use strict';

const { supabaseAdmin } = require("../../config/supabase");

/*
==================================================
CREATE WATCH (Vendor Only)
==================================================
*/
exports.createWatch = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);
    console.log("USER:", req.user);

    const { name, brand, price, description } = req.body;
    const file = req.file;

    if (!name || !brand || !price || !description) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    let imageUrl = null;

    if (file) {
      const fileName = `${Date.now()}-${file.originalname}`;

      const { error: uploadError } = await supabaseAdmin.storage
        .from(process.env.SUPABASE_STORAGE_BUCKET)
        .upload(fileName, file.buffer, {
          contentType: file.mimetype,
        });

      if (!uploadError) {
        const { data } = supabaseAdmin.storage
          .from(process.env.SUPABASE_STORAGE_BUCKET)
          .getPublicUrl(fileName);

        imageUrl = data.publicUrl;
      } else {
        console.error("Storage upload error:", uploadError);
      }
    }

    const { data, error } = await supabaseAdmin
      .from("watches")
      .insert([
        {
          name,
          brand,
          price: Number(price),
          description,
          image_url: imageUrl,
          vendor_id: req.user.uid,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Insert error:", error);
      return res.status(500).json({ error: error.message });
    }

    res.status(201).json(data);
  } catch (err) {
    console.error("Create Watch Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/*
==================================================
GET ALL WATCHES (Public)
==================================================
*/
exports.getAllWatches = async (req, res) => {
  try {
    const { data, error } = await supabaseAdmin
      .from("watches")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }

    res.json(data);
  } catch (err) {
    console.error("Get All Watches Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/*
==================================================
GET VENDOR WATCHES
==================================================
*/
exports.getVendorWatches = async (req, res) => {
  try {
    const { data, error } = await supabaseAdmin
      .from("watches")
      .select("*")
      .eq("vendor_id", req.user.uid)   // ✅ FIXED HERE
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }

    res.json(data);
  } catch (err) {
    console.error("Vendor Watches Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/*
==================================================
UPDATE WATCH
==================================================
*/
exports.updateWatch = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, brand, price, description } = req.body;
    const file = req.file;

    const { data: existingWatch, error: fetchError } = await supabaseAdmin
      .from("watches")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !existingWatch) {
      return res.status(404).json({ message: "Watch not found" });
    }

    if (existingWatch.vendor_id !== req.user.uid) {   // ✅ FIXED HERE
      return res.status(403).json({ message: "Not authorized" });
    }

    let imageUrl = existingWatch.image_url;

    if (file) {
      const fileName = `${Date.now()}-${file.originalname}`;

      const { error: uploadError } = await supabaseAdmin.storage
        .from(process.env.SUPABASE_STORAGE_BUCKET)
        .upload(fileName, file.buffer, {
          contentType: file.mimetype,
        });

      if (uploadError) {
        console.error(uploadError);
        return res.status(500).json({ error: uploadError.message });
      }

      const { data } = supabaseAdmin.storage
        .from(process.env.SUPABASE_STORAGE_BUCKET)
        .getPublicUrl(fileName);

      imageUrl = data.publicUrl;
    }

    const { data: updatedWatch, error } = await supabaseAdmin
      .from("watches")
      .update({
        name: name || existingWatch.name,
        brand: brand || existingWatch.brand,
        price: price ? Number(price) : existingWatch.price,
        description: description || existingWatch.description,
        image_url: imageUrl,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }

    res.json(updatedWatch);
  } catch (err) {
    console.error("Update Watch Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/*
==================================================
DELETE WATCH
==================================================
*/
exports.deleteWatch = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: existingWatch, error: fetchError } = await supabaseAdmin
      .from("watches")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !existingWatch) {
      return res.status(404).json({ message: "Watch not found" });
    }

    if (existingWatch.vendor_id !== req.user.uid) {   // ✅ FIXED HERE
      return res.status(403).json({ message: "Not authorized" });
    }

    const { error } = await supabaseAdmin
      .from("watches")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }

    res.json({ message: "Watch deleted successfully" });
  } catch (err) {
    console.error("Delete Watch Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/*
==================================================
GET SINGLE WATCH
==================================================
*/
exports.getWatchById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabaseAdmin
      .from("watches")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return res.status(404).json({ message: "Watch not found" });
    }

    res.json(data);
  } catch (err) {
    console.error("Get Watch Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};