import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Play,
  Square,
  RotateCcw,
  Save,
  Download,
  Plus,
  FileCode2,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { PythonEditor } from '../components/editor/PythonEditor';
import { OutputConsole } from '../components/console/OutputConsole';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { usePythonRunner } from '../hooks/usePythonRunner';
import { useToast } from '../hooks/useToast';
import { loadSettings } from '../services/settingsService';
import {
  listFiles,
  createFile,
  saveFile,
  downloadPythonFile,
} from '../services/workspaceService';
import { recordActivity } from '../services/database';

const DEFAULT_SAMPLE_CODE = `# Welcome to PythonLab Playground
# Press Ctrl+Enter to run, Ctrl+S to save

def greet(name):
    return f"Hello, {name}! Welcome to PythonLab."

for i in range(1, 4):
    print(f"{i}.", greet("Learner"))
`;

export default function Playground() {
  const location = useLocation();
  const { addToast } = useToast();
  const {
    status,
    isRunning,
    stdout,
    stderr,
    error,
    durationMs,
    runCode,
    stopExecution,
    clearOutput,
  } = usePythonRunner();

  const [files, setFiles] = useState([]);
  const [tabs, setTabs] = useState([
    {
      id: 'scratch_default',
      name: 'main.py',
      content: location.state?.initialCode || DEFAULT_SAMPLE_CODE,
      savedContent: location.state?.initialCode || DEFAULT_SAMPLE_CODE,
      isSavedFile: false,
    },
  ]);
  const [activeTabId, setActiveTabId] = useState('scratch_default');
  const [inputText, setInputText] = useState('');
  const [showExplorer, setShowExplorer] = useState(true);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showNewFileModal, setShowNewFileModal] = useState(false);
  const [newFileName, setNewFileName] = useState('');

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  const refreshFiles = useCallback(async () => {
    const loaded = await listFiles();
    setFiles(loaded);
  }, []);

  useEffect(() => {
    refreshFiles();
  }, [refreshFiles]);

  // Open file passed via router state (e.g. from Workspace or Lesson)
  useEffect(() => {
    if (location.state?.file) {
      const f = location.state.file;
      setTabs((prev) => {
        if (prev.some((t) => t.id === f.id)) return prev;
        return [
          ...prev,
          {
            id: f.id,
            name: f.name,
            content: f.content,
            savedContent: f.content,
            isSavedFile: true,
          },
        ];
      });
      setActiveTabId(f.id);
    } else if (location.state?.initialCode) {
      setTabs((prev) =>
        prev.map((t, idx) =>
          idx === 0
            ? {
                ...t,
                content: location.state.initialCode,
                savedContent: location.state.initialCode,
              }
            : t
        )
      );
      setActiveTabId(tabs[0].id);
    }
  }, [location.state]);

  const updateActiveContent = (nextCode) => {
    setTabs((prev) =>
      prev.map((t) => (t.id === activeTab.id ? { ...t, content: nextCode } : t))
    );
  };

  const handleOpenSavedFile = (file) => {
    setTabs((prev) => {
      if (prev.some((t) => t.id === file.id)) return prev;
      return [
        ...prev,
        {
          id: file.id,
          name: file.name,
          content: file.content,
          savedContent: file.content,
          isSavedFile: true,
        },
      ];
    });
    setActiveTabId(file.id);
  };

  const handleCloseTab = (id, e) => {
    e.stopPropagation();
    if (tabs.length === 1) return;
    const nextTabs = tabs.filter((t) => t.id !== id);
    setTabs(nextTabs);
    if (activeTabId === id) {
      setActiveTabId(nextTabs[0].id);
    }
  };

  const handleRun = async () => {
    if (!activeTab) return;
    await runCode(activeTab.content, inputText);
    recordActivity({
      type: 'playground_run',
      targetId: activeTab.id,
      label: `Ran ${activeTab.name}`,
      durationSeconds: 30,
    }).catch(() => {});
  };

  const handleSave = async () => {
    if (!activeTab) return;
    try {
      if (activeTab.isSavedFile) {
        const existing = files.find((f) => f.id === activeTab.id) || {
          id: activeTab.id,
          name: activeTab.name,
          createdAt: new Date().toISOString(),
        };
        const updated = await saveFile({ ...existing, content: activeTab.content });
        setTabs((prev) =>
          prev.map((t) =>
            t.id === activeTab.id ? { ...t, savedContent: updated.content } : t
          )
        );
        await refreshFiles();
        addToast(`Saved ${updated.name}`, 'success');
      } else {
        const created = await createFile({
          name: activeTab.name,
          content: activeTab.content,
        });
        setTabs((prev) =>
          prev.map((t) =>
            t.id === activeTab.id
              ? {
                  ...t,
                  id: created.id,
                  name: created.name,
                  savedContent: created.content,
                  isSavedFile: true,
                }
              : t
          )
        );
        setActiveTabId(created.id);
        await refreshFiles();
        addToast(`Saved ${created.name} to My Workspace`, 'success');
      }
    } catch (err) {
      addToast(err.message || 'Failed to save file', 'error');
    }
  };

  const handleReset = () => {
    const settings = loadSettings();
    const isDirty = activeTab.content !== activeTab.savedContent;
    if (settings.execution.confirmBeforeReset && isDirty) {
      setShowResetModal(true);
    } else {
      updateActiveContent(activeTab.savedContent || DEFAULT_SAMPLE_CODE);
    }
  };

  const handleCreateNewFile = async (e) => {
    e.preventDefault();
    try {
      const created = await createFile({
        name: newFileName || 'new_script.py',
        content: '# New Python script\nprint("Hello, PythonLab!")\n',
      });
      await refreshFiles();
      handleOpenSavedFile(created);
      setShowNewFileModal(false);
      setNewFileName('');
      addToast(`Created ${created.name}`, 'success');
    } catch (err) {
      addToast(err.message || 'Failed to create file', 'error');
    }
  };

  return (
    <div className="d-flex flex-column gap-3">
      {/* Toolbar */}
      <div className="pl-card px-3 py-2 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex flex-wrap align-items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowExplorer((v) => !v)}
            title="Toggle file explorer"
          >
            {showExplorer ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
            <span className="d-none d-sm-inline">Files</span>
          </Button>
          {!isRunning ? (
            <Button variant="primary" size="sm" onClick={handleRun}>
              <Play size={15} />
              <span>Run</span>
            </Button>
          ) : (
            <Button variant="danger" size="sm" onClick={stopExecution}>
              <Square size={15} />
              <span>Stop</span>
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={handleSave}>
            <Save size={15} />
            <span>Save</span>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => downloadPythonFile(activeTab.name, activeTab.content)}
          >
            <Download size={15} />
            <span className="d-none d-sm-inline">Download .py</span>
          </Button>
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw size={15} />
            <span className="d-none d-sm-inline">Reset</span>
          </Button>
        </div>

        <div className="text-muted-custom" style={{ fontSize: '0.8rem' }}>
          Shortcuts: <code>Ctrl+Enter</code> Run · <code>Ctrl+S</code> Save
        </div>
      </div>

      {/* Main Split Area */}
      <div className="row g-3">
        {showExplorer && (
          <div className="col-12 col-lg-3 col-xl-2">
            <div className="pl-card h-100 d-flex flex-column" style={{ minHeight: 240 }}>
              <div className="pl-card-header py-2 px-3">
                <span style={{ fontWeight: 600, fontSize: '0.86rem' }}>Saved Files</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowNewFileModal(true)}
                  ariaLabel="New file"
                  title="New file"
                >
                  <Plus size={15} />
                </Button>
              </div>
              <div className="p-2 flex-grow-1" style={{ overflowY: 'auto', maxHeight: 420 }}>
                {files.length === 0 ? (
                  <div className="p-2 text-muted-custom" style={{ fontSize: '0.8rem' }}>
                    No saved files yet. Click Save or + to store files in IndexedDB.
                  </div>
                ) : (
                  files.map((file) => (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => handleOpenSavedFile(file)}
                      className="w-100 text-start border-0 bg-transparent px-2 py-2 rounded d-flex align-items-center gap-2"
                      style={{
                        color:
                          activeTab.id === file.id
                            ? 'var(--color-primary)'
                            : 'var(--color-text)',
                        backgroundColor:
                          activeTab.id === file.id
                            ? 'var(--color-primary-soft)'
                            : 'transparent',
                        fontSize: '0.84rem',
                        cursor: 'pointer',
                      }}
                    >
                      <FileCode2 size={15} style={{ flexShrink: 0 }} />
                      <span className="text-truncate">{file.name}</span>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        <div className={showExplorer ? 'col-12 col-lg-9 col-xl-10' : 'col-12'}>
          <div className="d-flex flex-column gap-3">
            {/* Editor Tabs */}
            <div className="d-flex align-items-center gap-1 overflow-auto pb-1">
              {tabs.map((tab) => {
                const isActive = tab.id === activeTab.id;
                const isDirty = tab.content !== tab.savedContent;
                return (
                  <div
                    key={tab.id}
                    onClick={() => setActiveTabId(tab.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveTabId(tab.id)}
                    className="d-inline-flex align-items-center gap-2 px-3 py-1"
                    style={{
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-border)',
                      backgroundColor: isActive
                        ? 'var(--color-surface)'
                        : 'var(--color-surface-subtle)',
                      color: isActive ? 'var(--color-primary)' : 'var(--color-muted)',
                      fontSize: '0.83rem',
                      fontWeight: isActive ? 600 : 500,
                      cursor: 'pointer',
                    }}
                  >
                    <span>
                      {tab.name}
                      {isDirty ? ' •' : ''}
                    </span>
                    {tabs.length > 1 && (
                      <X
                        size={13}
                        onClick={(e) => handleCloseTab(tab.id, e)}
                        style={{ opacity: 0.7 }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <PythonEditor
              value={activeTab.content}
              onChange={updateActiveContent}
              onRun={handleRun}
              onSave={handleSave}
              height="400px"
            />

            <OutputConsole
              status={status}
              stdout={stdout}
              stderr={stderr}
              error={error}
              durationMs={durationMs}
              inputText={inputText}
              onInputChange={setInputText}
              onClear={clearOutput}
            />
          </div>
        </div>
      </div>

      {/* Confirm Reset Modal */}
      <Modal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        title="Reset Code?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowResetModal(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                updateActiveContent(activeTab.savedContent || DEFAULT_SAMPLE_CODE);
                setShowResetModal(false);
              }}
            >
              Reset Changes
            </Button>
          </>
        }
      >
        <p className="mb-0">
          You have unsaved changes in <strong>{activeTab?.name}</strong>. Resetting will discard them.
        </p>
      </Modal>

      {/* New File Modal */}
      <Modal
        isOpen={showNewFileModal}
        onClose={() => setShowNewFileModal(false)}
        title="Create New Python File"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowNewFileModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateNewFile}>
              Create File
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateNewFile}>
          <label htmlFor="pl-new-filename" className="form-label" style={{ fontSize: '0.86rem' }}>
            File Name
          </label>
          <input
            id="pl-new-filename"
            type="text"
            className="pl-input"
            placeholder="e.g. fibonacci.py"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            autoFocus
          />
        </form>
      </Modal>
    </div>
  );
}
