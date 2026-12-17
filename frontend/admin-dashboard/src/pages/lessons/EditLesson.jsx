
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiUpload,
  FiVideo,
  FiLink,
  FiYoutube,
} from 'react-icons/fi';

import LessonForm from '../../components/lessons/LessonForm';
import LessonVideoPreview from '../../components/lessons/LessonVideoPreview';
import lessonService from '../../services/lessonService';

function EditLesson() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState('');

  const loadLesson = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await lessonService.getLessonById(id);
      setLesson(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load lesson.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLesson();
  }, [id]);

  const handleUpdate = async (lessonData) => {
    try {
      setSubmitting(true);

      await lessonService.updateLesson(id, lessonData);

      alert('Lesson updated successfully!');
      navigate('/lessons');
    } catch (err) {
      alert(
        err.response?.data?.message || 'Unable to update lesson.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleVideoUpload = async (event) => {
    event.preventDefault();

    if (!videoFile) {
      alert('Please select a video file.');
      return;
    }

    const formData = new FormData();
    formData.append('video', videoFile);

    try {
      setUploading(true);

      await lessonService.uploadLessonVideo(id, formData);

      setVideoFile(null);
      event.target.reset();

      alert('Video uploaded successfully!');
      await loadLesson();
    } catch (err) {
      alert(
        err.response?.data?.message || 'Video upload failed.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleVideoUrlUpload = async (event) => {
    event.preventDefault();

    if (!videoUrl.trim()) {
      alert('Please enter a YouTube or direct video URL.');
      return;
    }

    try {
      setUploading(true);

      await lessonService.uploadLessonVideoFromUrl(
        id,
        videoUrl.trim()
      );

      setVideoUrl('');

      alert('Video URL saved successfully!');
      await loadLesson();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        'Unable to save video URL.'
      );
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <div className="management-page">Loading lesson...</div>;
  }

  if (error || !lesson) {
    return (
      <section className="management-page">
        <div className="form-error">
          {error || 'Lesson not found.'}
        </div>

        <Link to="/lessons" className="secondary-button">
          Back to Lessons
        </Link>
      </section>
    );
  }

  return (
    <section className="management-page">
      <div className="management-heading">
        <div>
          <span className="page-eyebrow">
            ACADEMY MANAGEMENT
          </span>
          <h1>Edit Lesson</h1>
          <p>Update lesson details and manage its video.</p>
        </div>

        <Link to="/lessons" className="secondary-button">
          <FiArrowLeft /> Back to Lessons
        </Link>
      </div>

      <div className="form-card">
        <h2>Lesson Information</h2>

        <LessonForm
          key={lesson.id}
          initialData={lesson}
          onSubmit={handleUpdate}
          submitting={submitting}
          submitLabel="Update Lesson"
        />
      </div>

      <div className="form-card video-management-card">
        <h2>
          <FiVideo /> Lesson Video
        </h2>

        {lesson.videoUrl ? (
          <div className="current-video">
            <p>
              <strong>Current lesson video</strong>
            </p>

            <LessonVideoPreview
              videoUrl={lesson.videoUrl}
              title={lesson.title}
            />

            <a
              href={lesson.videoUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open video in a new tab
            </a>

            <p className="muted-text">
              {lesson.videoPublicId
                ? 'Stored on Cloudinary'
                : 'External video URL (YouTube or another source)'}
            </p>
          </div>
        ) : (
          <p className="muted-text">
            No video has been uploaded yet.
          </p>
        )}

        <form
          onSubmit={handleVideoUpload}
          className="video-upload-form"
        >
          <div className="form-group">
            <label htmlFor="videoFile">
              Upload from your computer
            </label>

            <input
              id="videoFile"
              type="file"
              accept="video/mp4,video/webm,video/quicktime,video/x-matroska"
              onChange={(event) =>
                setVideoFile(event.target.files?.[0] || null)
              }
            />
          </div>

          <button
            type="submit"
            className="primary-button"
            disabled={uploading || !videoFile}
          >
            <FiUpload />
            {uploading ? 'Uploading...' : 'Upload Video'}
          </button>
        </form>

        <div className="video-divider">OR</div>

        <form
          onSubmit={handleVideoUrlUpload}
          className="video-upload-form"
        >
          <div className="form-group">
            <label htmlFor="videoUrl">
              <FiYoutube /> YouTube URL or direct video URL
            </label>

            <input
              id="videoUrl"
              type="url"
              value={videoUrl}
              onChange={(event) =>
                setVideoUrl(event.target.value)
              }
              placeholder="https://www.youtube.com/watch?v=..."
            />

            <p className="muted-text">
              YouTube links are embedded directly. Direct MP4
              links are imported into Cloudinary.
            </p>
          </div>

          <button
            type="submit"
            className="primary-button"
            disabled={uploading || !videoUrl.trim()}
          >
            <FiLink />
            {uploading ? 'Processing...' : 'Save Video URL'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default EditLesson;
