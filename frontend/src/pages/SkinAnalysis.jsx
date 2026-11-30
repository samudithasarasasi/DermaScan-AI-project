import { useState } from "react";
import axios from "axios";
import {
  Upload,
  Image as ImageIcon,
  ScanFace,
  Loader2,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import "./SkinAnalysis.css";

const API_URL = "http://127.0.0.1:8000";

function SkinAnalysis() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    setError("");
    setResult(null);

    if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
      setError("Please upload a JPG, JPEG or PNG image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleAnalyze = async () => {
    if (!image) {
      setError("Please select an image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", image);

      const response = await axios.post(
        `${API_URL}/predict`,
        formData
      );

      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to connect to the AI server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setPreview(null);
    setResult(null);
    setError("");
  };

  return (
    <div className="analysis-page">

      <div className="analysis-heading">
        <div>
          <span className="page-label">AI DIAGNOSTIC TOOL</span>
          <h1>Skin Lesion Analysis</h1>
          <p>
            Upload a skin lesion image to receive an AI-generated
            classification result.
          </p>
        </div>

        <div className="model-status">
          <span className="status-dot"></span>
          EfficientNetB0 Active
        </div>
      </div>

      <div className="analysis-layout">

        {/* IMAGE UPLOAD */}

        <div className="upload-card">

          <div className="card-heading">
            <div className="heading-icon">
              <ImageIcon size={20} />
            </div>

            <div>
              <h2>Upload Image</h2>
              <p>Select a skin lesion image for analysis</p>
            </div>
          </div>

          <div className="upload-area">

            {preview ? (
              <div className="image-preview">
                <img src={preview} alt="Selected skin lesion" />

                <button
                  className="remove-image"
                  onClick={handleReset}
                >
                  Remove Image
                </button>
              </div>
            ) : (
              <label className="upload-label">

                <div className="upload-icon">
                  <Upload size={30} />
                </div>

                <h3>Drop your image here</h3>

                <p>or click to browse files</p>

                <span className="file-types">
                  JPG, JPEG or PNG · Maximum 10 MB
                </span>

                <input
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={handleImageChange}
                  hidden
                />

              </label>
            )}

          </div>

          {error && (
            <div className="error-message">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <button
            className="analyze-button"
            onClick={handleAnalyze}
            disabled={!image || loading}
          >
            {loading ? (
              <>
                <Loader2 className="spin" size={19} />
                Analyzing Image...
              </>
            ) : (
              <>
                <ScanFace size={19} />
                Analyze Image
              </>
            )}
          </button>

          <p className="upload-note">
            Supported image formats: JPG, JPEG and PNG.
          </p>

        </div>

        {/* PREDICTION RESULTS */}

        <div className="result-card">

          <div className="card-heading">
            <div className="heading-icon">
              <ScanFace size={20} />
            </div>

            <div>
              <h2>Analysis Results</h2>
              <p>AI classification output</p>
            </div>
          </div>

          {!result && !loading && (
            <div className="empty-result">

              <div className="empty-icon">
                <ScanFace size={38} />
              </div>

              <h3>No Results Yet</h3>

              <p>
                Upload a skin lesion image and click
                Analyze Image to see the prediction.
              </p>

            </div>
          )}

          {loading && (
            <div className="loading-result">
              <Loader2 size={38} className="spin" />
              <h3>Analyzing Image</h3>
              <p>Please wait while the AI model processes your image.</p>
            </div>
          )}

          {result && (
            <div className="prediction-result">

              <div className="success-label">
                <CheckCircle size={17} />
                Analysis Completed
              </div>

              <div className="prediction-main">
                <span>Predicted Class</span>

                <h2>
                  {result.predicted_class.toUpperCase()}
                </h2>

                <p>
                  Model Score: {result.confidence}%
                </p>
              </div>

              <h3 className="scores-title">
                Class Prediction Scores
              </h3>

              <div className="scores-list">

                {Object.entries(result.all_predictions).map(
                  ([className, score]) => (
                    <div className="score-item" key={className}>

                      <div className="score-info">
                        <span>{className.toUpperCase()}</span>
                        <span>{score}%</span>
                      </div>

                      <div className="score-track">
                        <div
                          className="score-fill"
                          style={{ width: `${score}%` }}
                        ></div>
                      </div>

                    </div>
                  )
                )}

              </div>

              <button
                className="reset-button"
                onClick={handleReset}
              >
                Analyze Another Image
              </button>

            </div>
          )}

        </div>

      </div>

      {/* DISCLAIMER */}

      <div className="disclaimer-box">
        <AlertCircle size={20} />

        <div>
          <h4>Important Medical Disclaimer</h4>
          <p>
            DermaScan AI is designed for educational and research
            purposes only. AI predictions are not medical diagnoses.
            The model score does not represent a confirmed probability
            of disease. Do not use these results to make medical
            decisions.
          </p>
        </div>

      </div>

    </div>
  );
}

export default SkinAnalysis;