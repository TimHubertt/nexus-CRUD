import { useState } from "react";

export default function ImagesComponent() {
  const [uploadedImages, setUploadedImages] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    
    // Create image objects from selected files
    const newImages = selectedFiles.map((file, index) => ({
      id: Date.now() + index, // Unique ID
      name: file.name,
      url: URL.createObjectURL(file),
      size: file.size
    }));
    
    // Add to existing images (not replace)
    setUploadedImages([...uploadedImages, ...newImages]);
    
    // Clear the file input so same file can be selected again
    e.target.value = '';
  };

  const handleRemoveImage = (id) => {
    // Find and revoke URL to free memory
    const imageToRemove = uploadedImages.find(img => img.id === id);
    if (imageToRemove) {
      URL.revokeObjectURL(imageToRemove.url);
    }
    
    // Remove from state
    setUploadedImages(uploadedImages.filter(img => img.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Remove all images?')) {
      // Clean up all URLs
      uploadedImages.forEach(img => URL.revokeObjectURL(img.url));
      setUploadedImages([]);
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-danger text-white">
        <h5 className="mb-0">Images - Choose, Upload & List</h5>
      </div>
      <div className="card-body">
        
        {/* File Chooser */}
        <div className="mb-4">
          <label className="form-label fw-bold">Choose Images</label>
          <input 
            type="file" 
            className="form-control" 
            multiple 
            accept="image/*" 
            onChange={handleFileChange} 
          />
          <small className="text-muted">
            Select one or more images. They will be displayed below.
          </small>
        </div>

        {/* Uploaded Images Display */}
        {uploadedImages.length > 0 && (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0">Uploaded Images ({uploadedImages.length})</h6>
              <button 
                className="btn btn-sm btn-outline-danger"
                onClick={handleClearAll}
              >
                Clear All
              </button>
            </div>

            {/* Images in Cards - Side by Side */}
            <div className="row g-3">
              {uploadedImages.map((img) => (
                <div key={img.id} className="col-lg-3 col-md-4 col-sm-6">
                  <div className="card h-100 shadow-sm position-relative">
                    {/* Delete Button - Top Right Corner */}
                    <button
                      className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2"
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        padding: 0,
                        fontSize: '18px',
                        lineHeight: '1',
                        zIndex: 10
                      }}
                      onClick={() => handleRemoveImage(img.id)}
                      title="Remove image"
                    >
                      ×
                    </button>

                    {/* Image */}
                    <img 
                      src={img.url} 
                      className="card-img-top" 
                      alt={img.name} 
                      style={{
                        height: '200px',
                        objectFit: 'cover',
                        width: '100%'
                      }} 
                    />
                    
                    {/* Image Info */}
                    <div className="card-body p-2">
                      <p className="card-text small mb-1 text-truncate fw-bold" title={img.name}>
                        {img.name}
                      </p>
                      <p className="card-text small text-muted mb-0">
                        {(img.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {uploadedImages.length === 0 && (
          <div className="text-center py-5">
            <svg width="64" height="64" fill="currentColor" className="text-muted mb-3" viewBox="0 0 16 16">
              <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
              <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z"/>
            </svg>
            <h5 className="text-muted">No images uploaded yet</h5>
            <p className="text-muted">Choose files above to get started</p>
          </div>
        )}

      </div>
    </div>
  );
}