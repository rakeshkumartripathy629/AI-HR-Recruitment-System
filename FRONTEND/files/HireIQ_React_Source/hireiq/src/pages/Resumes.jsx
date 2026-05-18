import { useState, useEffect, useRef } from "react";

import { Upload, Trash2 } from "lucide-react";

import { resumeAPI } from "../api";

import { useApp } from "../context/AppContext";

import { Spinner, SectionHeader } from "../components/UI";

export default function Resumes() {
  const { navigate, toast } = useApp();

  const fileRef = useRef();

  // ===================================================
  // STATES
  // ===================================================

  const [loading, setLoading] = useState(true);

  const [uploading, setUploading] = useState(false);

  const [dragOver, setDragOver] = useState(false);

  const [resumes, setResumes] = useState([]);

  // ===================================================
  // FETCH ALL RESUMES
  // ===================================================

  const fetchResumes = async () => {
    try {
      setLoading(true);

      const response = await resumeAPI.list();

      setResumes(response.data.data || []);
    } catch (error) {
      console.error(error);

      toast(error?.message || "Failed to fetch resumes");
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // LOAD ON PAGE
  // ===================================================

  useEffect(() => {
    fetchResumes();
  }, []);

  // ===================================================
  // UPLOAD RESUME
  // ===================================================

  const handleFile = async (file) => {
    if (!file) return;

    try {
      setUploading(true);

      await resumeAPI.upload(file);

      toast("✅ Resume uploaded successfully");

      fetchResumes();
    } catch (error) {
      console.error(error);

      toast(error?.message || "Resume upload failed");
    } finally {
      setUploading(false);
    }
  };

  // ===================================================
  // DELETE RESUME
  // ===================================================

  const deleteResume = async (id) => {
    try {
      const confirmDelete = window.confirm("Delete this resume?");

      if (!confirmDelete) return;

      await resumeAPI.delete(id);

      toast("🗑️ Resume deleted successfully");

      fetchResumes();
    } catch (error) {
      console.error(error);

      toast(error?.message || "Delete failed");
    }
  };

  // ===================================================
  // DRAG DROP
  // ===================================================

  const onDrop = (e) => {
    e.preventDefault();

    setDragOver(false);

    handleFile(e.dataTransfer.files[0]);
  };

  // ===================================================
  // UI
  // ===================================================

  return (
    <div
      className="
      p-8
      animate-fade-in
    "
    >
      {/* ===================================================
          HEADER
      =================================================== */}

      <SectionHeader
        title="Resume Management"
        sub="Upload and manage candidate resumes"
      />

      {/* ===================================================
          UPLOAD SECTION
      =================================================== */}

      <div
        className="
        card
        mt-6
        mb-8
      "
      >
        <div
          className="
          font-bold
          text-lg
          mb-5
        "
        >
          📤 Upload Resume
        </div>

        {/* DROP ZONE */}

        <div
          className={`
            upload-zone
            transition-all
            duration-200

            ${dragOver ? "!border-accent bg-accent/5" : ""}
          `}
          onDrop={onDrop}
          onDragOver={(e) => {
            e.preventDefault();

            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => fileRef.current?.click()}
        >
          <input
            ref={fileRef}
            type="file"
            hidden
            accept=".pdf"
            onChange={(e) => handleFile(e.target.files[0])}
          />

          <div
            className="
            text-5xl
            mb-3
          "
          >
            📄
          </div>

          <div
            className="
            font-semibold
            mb-2
          "
          >
            Upload PDF Resume
          </div>

          <div
            className="
            text-sm
            text-muted
          "
          >
            Drag & Drop or Click
          </div>
        </div>

        {/* BUTTON */}

        <button
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="
            btn-primary
            w-full
            mt-5
            justify-center
            gap-2
          "
        >
          {uploading ? (
            <Spinner size={16} />
          ) : (
            <>
              <Upload size={16} />
              Upload Resume
            </>
          )}
        </button>
      </div>

      {/* ===================================================
          RESUME TABLE
      =================================================== */}

      <div className="card">
        <SectionHeader
          title="All Resumes"
          sub={`${resumes.length} resumes found`}
        />

        {/* LOADING */}

        {loading ? (
          <div
            className="
            flex
            justify-center
            py-16
          "
          >
            <Spinner size={28} />
          </div>
        ) : resumes.length === 0 ? (
          /* EMPTY */

          <div
            className="
            text-center
            py-16
            text-muted
          "
          >
            No resumes found
          </div>
        ) : (
          /* TABLE */

          <div
            className="
            overflow-x-auto
          "
          >
            <table
              className="
              w-full
              text-sm
            "
            >
              <thead>
                <tr>
                  {[
                    "Candidate",
                    "Skills",
                    "Experience",
                    "Education",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="
                        text-left
                        px-4
                        py-3
                        border-b
                        border-border
                        text-xs
                        uppercase
                        tracking-wide
                        text-muted
                      "
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {resumes.map((resume) => (
                  <tr
                    key={resume._id}
                    className="
                      border-b
                      border-border
                      hover:bg-white/[0.02]
                      transition-colors
                    "
                  >
                    {/* ===================================================
                        NAME
                    =================================================== */}

                    <td
                      className="
                      px-4
                      py-4
                    "
                    >
                      <div
                        className="
                        font-semibold
                      "
                      >
                        {resume?.parsedData?.name || "Unknown"}
                      </div>

                      <div
                        className="
                        text-xs
                        text-muted
                        mt-1
                      "
                      >
                        {resume._id}
                      </div>
                    </td>

                    {/* ===================================================
                        SKILLS
                    =================================================== */}

                    <td
                      className="
                      px-4
                      py-4
                    "
                    >
                      <div
                        className="
                        flex
                        flex-wrap
                        gap-2
                      "
                      >
                        {resume?.parsedData?.skills?.length > 0 ? (
                          resume.parsedData.skills.map((skill, i) => (
                            <span
                              key={i}
                              className="
                                  skill-tag
                                "
                            >
                              {skill}
                            </span>
                          ))
                        ) : (
                          <span
                            className="
                            text-muted
                          "
                          >
                            N/A
                          </span>
                        )}
                      </div>
                    </td>

                    {/* ===================================================
                        EXPERIENCE
                    =================================================== */}

                    <td
                      className="
                      px-4
                      py-4
                    "
                    >
                      {resume?.parsedData?.experience || "N/A"}
                    </td>

                    {/* ===================================================
                        EDUCATION
                    =================================================== */}

                    <td
                      className="
                      px-4
                      py-4
                    "
                    >
                      {resume?.parsedData?.education || "N/A"}
                    </td>

                    {/* ===================================================
                        ACTIONS
                    =================================================== */}

                    <td
                      className="
                      px-4
                      py-4
                    "
                    >
                      <div
                        className="
                        flex
                        gap-2
                        flex-wrap
                      "
                      >
                        {/* ATS */}

                        <button
                          onClick={() => navigate("ats")}
                          className="
                            btn-success
                          "
                        >
                          ATS →
                        </button>

                        {/* INTERVIEW */}

                        <button
                          onClick={() => navigate("interviews")}
                          className="
                            btn-ghost
                          "
                        >
                          Interview →
                        </button>

                        {/* DELETE */}

                        <button
                          onClick={() => deleteResume(resume._id)}
                          className="
                            btn-danger-soft
                            p-2
                          "
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
