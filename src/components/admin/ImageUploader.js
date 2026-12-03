"use client";

import { useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { Upload, X, Loader2, GripVertical, ImagePlus } from "lucide-react";

/**
 * ImageUploader — drag-and-drop image upload for admin product forms.
 * Uploads to Supabase Storage bucket "product-images".
 * Calls onChange(urls) whenever the list changes.
 */
export default function ImageUploader({ value = [], onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  async function handleFiles(files) {
    setError("");
    const fileArray = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (fileArray.length === 0) return;

    setUploading(true);
    const newUrls = [...value];

    for (const file of fileArray) {
      // Sanitise filename — remove spaces, lowercase
      const ext = file.name.split(".").pop().toLowerCase();
      const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { data, error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(filename, file, { cacheControl: "3600", upsert: false });

      if (uploadError) {
        setError(`Failed to upload ${file.name}: ${uploadError.message}`);
        continue;
      }

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from("product-images")
        .getPublicUrl(data.path);

      newUrls.push(publicUrl);
    }

    onChange(newUrls);
    setUploading(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  async function removeImage(index) {
    const url = value[index];
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);

    // Try to delete from storage (best effort)
    try {
      const path = url.split("/product-images/")[1];
      if (path) await supabase.storage.from("product-images").remove([path]);
    } catch {}
  }

  function moveUp(index) {
    if (index === 0) return;
    const updated = [...value];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    onChange(updated);
  }

  function moveDown(index) {
    if (index === value.length - 1) return;
    const updated = [...value];
    [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
    onChange(updated);
  }

  return (
    <div>
      {/* Existing images */}
      {value.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "16px" }}>
          {value.map((url, i) => (
            <div
              key={url}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                borderRadius: "8px",
                padding: "10px",
              }}
            >
              {/* Preview */}
              <img
                src={url}
                alt={`Product image ${i + 1}`}
                style={{ width: "56px", height: "56px", objectFit: "cover", borderRadius: "4px", flexShrink: 0 }}
              />

              {/* URL */}
              <p style={{ flex: 1, fontSize: "11px", color: "#666", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {i === 0 ? "Main image (shown first)" : `Image ${i + 1}`}
              </p>

              {/* Order controls */}
              <div style={{ display: "flex", gap: "4px" }}>
                <button
                  type="button"
                  onClick={() => moveUp(i)}
                  disabled={i === 0}
                  style={{ background: "none", border: "1px solid #2a2a2a", borderRadius: "4px", width: "28px", height: "28px", color: i === 0 ? "#333" : "#888", cursor: i === 0 ? "default" : "pointer", fontSize: "12px" }}
                  title="Move up"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveDown(i)}
                  disabled={i === value.length - 1}
                  style={{ background: "none", border: "1px solid #2a2a2a", borderRadius: "4px", width: "28px", height: "28px", color: i === value.length - 1 ? "#333" : "#888", cursor: i === value.length - 1 ? "default" : "pointer", fontSize: "12px" }}
                  title="Move down"
                >
                  ↓
                </button>
              </div>

              {/* Remove */}
              <button
                type="button"
                onClick={() => removeImage(i)}
                style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", padding: "4px" }}
                title="Remove image"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
        style={{
          border: "2px dashed #2a2a2a",
          borderRadius: "8px",
          padding: "32px 20px",
          textAlign: "center",
          cursor: "pointer",
          transition: "border-color 0.2s",
          background: "#111",
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = "#D9B99A"}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = "#2a2a2a"}
      >
        {uploading ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
            <Loader2 size={24} style={{ color: "#D9B99A", animation: "spin 1s linear infinite" }} />
            <p style={{ fontSize: "13px", color: "#666" }}>Uploading…</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
            <ImagePlus size={28} style={{ color: "#555" }} />
            <p style={{ fontSize: "13px", color: "#888" }}>
              <span style={{ color: "#D9B99A", fontWeight: 600 }}>Click to upload</span> or drag and drop
            </p>
            <p style={{ fontSize: "11px", color: "#555" }}>PNG, JPG, JPEG — multiple files supported</p>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: "none" }}
        onChange={(e) => handleFiles(e.target.files)}
      />

      {error && (
        <p style={{ marginTop: "8px", fontSize: "12px", color: "#ef4444" }}>{error}</p>
      )}

      {value.length > 0 && (
        <p style={{ marginTop: "8px", fontSize: "11px", color: "#555" }}>
          First image is the main product photo. Use ↑↓ to reorder.
        </p>
      )}
    </div>
  );
}
