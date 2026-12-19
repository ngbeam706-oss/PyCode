import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Upload,
  Download,
  Trash2,
  Edit3,
  Copy,
  ExternalLink,
  Search,
  FolderCode,
  FileCode2,
} from 'lucide-react';
import {
  listFiles,
  createFile,
  renameFile,
  duplicateFile,
  deleteFile,
  downloadPythonFile,
} from '../services/workspaceService';
import { useToast } from '../hooks/useToast';
import { Card, CardBody } from '../components/common/Card';
import { PageHero } from '../components/common/PageHero';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { EmptyState } from '../components/common/EmptyState';

export default function Workspace() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const fileInputRef = useRef(null);

  const [files, setFiles] = useState([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('updatedAt'); // 'updatedAt' | 'name'
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [renameTarget, setRenameTarget] = useState(null);
  const [renameValue, setRenameValue] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    const data = await listFiles();
    setFiles(data);
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = files
    .filter((f) => {
      if (!search.trim()) return true;
      const q = search.trim().toLowerCase();
      return (
        f.name.toLowerCase().includes(q) ||
        (f.content && f.content.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const created = await createFile({
        name: newName || 'untitled.py',
        content: '# Created in PythonLab Workspace\nprint("Hello, PythonLab!")\n',
      });
      await load();
      setShowCreateModal(false);
      setNewName('');
      addToast(`Created ${created.name}`, 'success');
    } catch (err) {
      addToast(err.message || 'Failed to create file', 'error');
    }
  };

  const handleRename = async (e) => {
    e.preventDefault();
    if (!renameTarget) return;
    try {
      await renameFile(renameTarget.id, renameValue);
      await load();
      setRenameTarget(null);
      addToast('File renamed', 'success');
    } catch (err) {
      addToast(err.message || 'Failed to rename file', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteFile(deleteTarget.id);
    await load();
    setDeleteTarget(null);
    addToast('File deleted', 'info');
  };

  const handleImport = async (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;
    try {
      for (const f of selected) {
        const text = await f.text();
        await createFile({ name: f.name, content: text });
      }
      await load();
      addToast(`Imported ${selected.length} file(s)`, 'success');
    } catch (err) {
      addToast(err.message || 'Import failed', 'error');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <PageHero
        tone="indigo"
        eyebrow={`${files.length} Saved Script${files.length === 1 ? '' : 's'} · IndexedDB`}
        eyebrowIcon={FolderCode}
        title="My Python Workspace"
        subtitle="Create, organize, import, and export your local Python scripts. Everything stays safely in your browser’s IndexedDB."
        mascotSrc="/assets/illustrations/hero-mascot.jpg"
        mascotAlt="PythonLab mascot next to code editor"
        actions={
          <>
            <input
              ref={fileInputRef}
              type="file"
              accept=".py,text/x-python"
              multiple
              className="d-none"
              onChange={handleImport}
            />
            <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
              <Upload size={15} />
              <span>Import .py</span>
            </Button>
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              <Plus size={15} />
              <span>New File</span>
            </Button>
          </>
        }
      />

      {/* Search & Sort */}
      <Card>
        <CardBody>
          <div className="row g-2 align-items-center">
            <div className="col-12 col-md-8">
              <div className="position-relative">
                <Search
                  size={15}
                  style={{
                    position: 'absolute',
                    left: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-muted)',
                  }}
                />
                <input
                  type="search"
                  className="pl-input"
                  style={{ paddingLeft: 32 }}
                  placeholder="Search saved files by name or content..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="col-12 col-md-4">
              <select
                className="pl-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort files"
              >
                <option value="updatedAt">Sort by: Last Modified</option>
                <option value="name">Sort by: Name (A–Z)</option>
              </select>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* File List */}
      <Card>
        {filtered.length === 0 ? (
          <EmptyState
            imageSrc="/assets/illustrations/hero-mascot.jpg"
            imageAlt="PythonLab mascot"
            title={files.length === 0 ? 'Your workspace is empty' : 'No matching files'}
            description={
              files.length === 0
                ? 'Create a new Python file, import an existing .py file, or save code from the Playground.'
                : 'Try adjusting your search query.'
            }
            action={
              files.length === 0 && (
                <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                  <Plus size={15} />
                  <span>Create First File</span>
                </Button>
              )
            }
          />
        ) : (
          <div className="table-responsive">
            <table className="table table-hover mb-0 align-middle" style={{ color: 'var(--color-text)' }}>
              <thead>
                <tr style={{ borderColor: 'var(--color-border)', fontSize: '0.82rem' }}>
                  <th className="px-3 py-3">File Name</th>
                  <th className="py-3">Last Modified</th>
                  <th className="py-3">Size</th>
                  <th className="px-3 py-3 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((file) => (
                  <tr key={file.id} style={{ borderColor: 'var(--color-border)' }}>
                    <td className="px-3">
                      <div className="d-flex align-items-center gap-2 fw-semibold">
                        <FileCode2 size={17} style={{ color: 'var(--color-primary)' }} />
                        <span>{file.name}</span>
                      </div>
                    </td>
                    <td className="text-muted-custom" style={{ fontSize: '0.84rem' }}>
                      {new Date(file.updatedAt).toLocaleString()}
                    </td>
                    <td className="text-muted-custom" style={{ fontSize: '0.84rem' }}>
                      {(file.content?.length || 0)} chars
                    </td>
                    <td className="px-3 text-end">
                      <div className="d-inline-flex gap-1">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => navigate('/playground', { state: { file } })}
                        >
                          <ExternalLink size={14} />
                          <span>Open</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Rename"
                          ariaLabel={`Rename ${file.name}`}
                          onClick={() => {
                            setRenameTarget(file);
                            setRenameValue(file.name);
                          }}
                        >
                          <Edit3 size={14} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Duplicate"
                          ariaLabel={`Duplicate ${file.name}`}
                          onClick={async () => {
                            await duplicateFile(file.id);
                            await load();
                            addToast(`Duplicated ${file.name}`, 'success');
                          }}
                        >
                          <Copy size={14} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Download .py"
                          ariaLabel={`Download ${file.name}`}
                          onClick={() => downloadPythonFile(file.name, file.content)}
                        >
                          <Download size={14} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Delete"
                          ariaLabel={`Delete ${file.name}`}
                          onClick={() => setDeleteTarget(file)}
                        >
                          <Trash2 size={14} style={{ color: 'var(--color-error)' }} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Create Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="New Python File"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreate}>
              Create
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreate}>
          <label className="form-label" style={{ fontSize: '0.86rem' }}>
            Filename
          </label>
          <input
            type="text"
            className="pl-input"
            placeholder="e.g. practice.py"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            autoFocus
          />
        </form>
      </Modal>

      {/* Rename Modal */}
      <Modal
        isOpen={Boolean(renameTarget)}
        onClose={() => setRenameTarget(null)}
        title="Rename File"
        footer={
          <>
            <Button variant="secondary" onClick={() => setRenameTarget(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleRename}>
              Save Name
            </Button>
          </>
        }
      >
        <form onSubmit={handleRename}>
          <input
            type="text"
            className="pl-input"
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            autoFocus
          />
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete File?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </>
        }
      >
        <p className="mb-0">
          Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
