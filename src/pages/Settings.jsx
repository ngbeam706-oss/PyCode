import React, { useState } from 'react';
import { RotateCcw, Sun, Moon, Monitor } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import {
  loadSettings,
  saveSettings,
  restoreDefaultSettings,
} from '../services/settingsService';

export default function Settings() {
  const { themePreference, setTheme } = useTheme();
  const { addToast } = useToast();
  const [settings, setSettings] = useState(() => loadSettings());

  const updateEditor = (key, value) => {
    const next = saveSettings({
      ...settings,
      editor: { ...settings.editor, [key]: value },
    });
    setSettings(next);
  };

  const updateExecution = (key, value) => {
    const next = saveSettings({
      ...settings,
      execution: { ...settings.execution, [key]: value },
    });
    setSettings(next);
  };

  const handleRestoreDefaults = () => {
    const defaults = restoreDefaultSettings();
    setSettings(defaults);
    setTheme(defaults.theme);
    addToast('Restored default settings', 'success');
  };

  return (
    <div className="d-flex flex-column gap-4" style={{ maxWidth: 880 }}>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h2 className="mb-1" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
            Settings
          </h2>
          <p className="mb-0 text-muted-custom" style={{ fontSize: '0.9rem' }}>
            Customize theme, Monaco editor, and local Python execution preferences.
          </p>
        </div>
        <Button variant="secondary" onClick={handleRestoreDefaults}>
          <RotateCcw size={15} />
          <span>Restore Defaults</span>
        </Button>
      </div>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <span style={{ fontWeight: 600 }}>Appearance</span>
        </CardHeader>
        <CardBody>
          <div className="d-flex flex-wrap gap-2">
            {[
              { id: 'light', label: 'Light Theme', icon: Sun },
              { id: 'dark', label: 'Dark Theme', icon: Moon },
              { id: 'system', label: 'System Default', icon: Monitor },
            ].map((item) => {
              const Icon = item.icon;
              const active = themePreference === item.id;
              return (
                <Button
                  key={item.id}
                  variant={active ? 'primary' : 'secondary'}
                  onClick={() => setTheme(item.id)}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </Button>
              );
            })}
          </div>
        </CardBody>
      </Card>

      {/* Editor Preferences */}
      <Card>
        <CardHeader>
          <span style={{ fontWeight: 600 }}>Editor Preferences</span>
        </CardHeader>
        <CardBody>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label" style={{ fontSize: '0.85rem' }}>
                Font Size (px)
              </label>
              <select
                className="pl-select"
                value={settings.editor.fontSize}
                onChange={(e) => updateEditor('fontSize', Number(e.target.value))}
              >
                {[12, 13, 14, 15, 16, 18, 20].map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}px
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label" style={{ fontSize: '0.85rem' }}>
                Tab Size
              </label>
              <select
                className="pl-select"
                value={settings.editor.tabSize}
                onChange={(e) => updateEditor('tabSize', Number(e.target.value))}
              >
                <option value={2}>2 spaces</option>
                <option value={4}>4 spaces</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label" style={{ fontSize: '0.85rem' }}>
                Word Wrap
              </label>
              <select
                className="pl-select"
                value={settings.editor.wordWrap}
                onChange={(e) => updateEditor('wordWrap', e.target.value)}
              >
                <option value="on">On</option>
                <option value="off">Off</option>
              </select>
            </div>

            <div className="col-md-4">
              <div className="form-check form-switch mt-2">
                <input
                  id="set-minimap"
                  className="form-check-input"
                  type="checkbox"
                  checked={Boolean(settings.editor.minimap)}
                  onChange={(e) => updateEditor('minimap', e.target.checked)}
                />
                <label className="form-check-label" htmlFor="set-minimap">
                  Show Minimap
                </label>
              </div>
            </div>

            <div className="col-md-4">
              <div className="form-check form-switch mt-2">
                <input
                  id="set-linenumbers"
                  className="form-check-input"
                  type="checkbox"
                  checked={settings.editor.lineNumbers === 'on'}
                  onChange={(e) => updateEditor('lineNumbers', e.target.checked ? 'on' : 'off')}
                />
                <label className="form-check-label" htmlFor="set-linenumbers">
                  Line Numbers
                </label>
              </div>
            </div>

            <div className="col-md-4">
              <div className="form-check form-switch mt-2">
                <input
                  id="set-brackets"
                  className="form-check-input"
                  type="checkbox"
                  checked={settings.editor.bracketMatching === 'always'}
                  onChange={(e) =>
                    updateEditor('bracketMatching', e.target.checked ? 'always' : 'never')
                  }
                />
                <label className="form-check-label" htmlFor="set-brackets">
                  Bracket Matching
                </label>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Execution Preferences */}
      <Card>
        <CardHeader>
          <span style={{ fontWeight: 600 }}>Python Execution Settings</span>
        </CardHeader>
        <CardBody>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label" style={{ fontSize: '0.85rem' }}>
                Execution Timeout
              </label>
              <select
                className="pl-select"
                value={settings.execution.timeoutMs}
                onChange={(e) => updateExecution('timeoutMs', Number(e.target.value))}
              >
                <option value={3000}>3 seconds</option>
                <option value={5000}>5 seconds (Default)</option>
                <option value={10000}>10 seconds</option>
                <option value={15000}>15 seconds</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label" style={{ fontSize: '0.85rem' }}>
                Output Size Limit
              </label>
              <select
                className="pl-select"
                value={settings.execution.maxOutputKb}
                onChange={(e) => updateExecution('maxOutputKb', Number(e.target.value))}
              >
                <option value={50}>50 KB</option>
                <option value={100}>100 KB (Default)</option>
                <option value={250}>250 KB</option>
              </select>
            </div>

            <div className="col-md-6">
              <div className="form-check form-switch mt-2">
                <input
                  id="set-clear-run"
                  className="form-check-input"
                  type="checkbox"
                  checked={Boolean(settings.execution.clearBeforeRun)}
                  onChange={(e) => updateExecution('clearBeforeRun', e.target.checked)}
                />
                <label className="form-check-label" htmlFor="set-clear-run">
                  Clear output before running
                </label>
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-check form-switch mt-2">
                <input
                  id="set-confirm-reset"
                  className="form-check-input"
                  type="checkbox"
                  checked={Boolean(settings.execution.confirmBeforeReset)}
                  onChange={(e) => updateExecution('confirmBeforeReset', e.target.checked)}
                />
                <label className="form-check-label" htmlFor="set-confirm-reset">
                  Confirm before resetting unsaved code
                </label>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
