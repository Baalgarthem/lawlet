import React, { useState } from 'react';
import { X, Image as ImageIcon, Stamp, CheckCircle2, Sliders, Type, Upload, ShieldCheck } from 'lucide-react';
import { DocumentLogoConfig, DocumentWatermarkConfig } from '../../domain/Entities';

interface BrandingModalProps {
  isOpen: boolean;
  onClose: () => void;
  logoConfig?: DocumentLogoConfig;
  watermarkConfig?: DocumentWatermarkConfig;
  onSaveBranding: (branding: {
    logo?: DocumentLogoConfig;
    watermark?: DocumentWatermarkConfig;
  }) => void;
}

export const BrandingModal: React.FC<BrandingModalProps> = ({
  isOpen,
  onClose,
  logoConfig,
  watermarkConfig,
  onSaveBranding
}) => {
  if (!isOpen) return null;

  // Estado del Logo
  const [logoEnabled, setLogoEnabled] = useState<boolean>(logoConfig?.enabled || false);
  const [logoUrl, setLogoUrl] = useState<string>(logoConfig?.imageUrl || '');
  const [logoPosition, setLogoPosition] = useState<'top-left' | 'top-center' | 'top-right'>(
    logoConfig?.position || 'top-right'
  );
  const [logoHeight, setLogoHeight] = useState<number>(logoConfig?.heightPx || 60);

  // Estado de la Marca de Agua
  const [watermarkEnabled, setWatermarkEnabled] = useState<boolean>(watermarkConfig?.enabled || false);
  const [watermarkType, setWatermarkType] = useState<'text' | 'image'>(watermarkConfig?.type || 'text');
  const [watermarkText, setWatermarkText] = useState<string>(watermarkConfig?.text || 'CONFIDENCIAL');
  const [watermarkImageUrl, setWatermarkImageUrl] = useState<string>(watermarkConfig?.imageUrl || '');
  const [watermarkOpacity, setWatermarkOpacity] = useState<number>(watermarkConfig?.opacity ?? 0.12);
  const [watermarkRotation, setWatermarkRotation] = useState<number>(watermarkConfig?.rotationDeg ?? -35);
  const [watermarkFontSize, setWatermarkFontSize] = useState<number>(watermarkConfig?.fontSizePt ?? 52);

  const [activeTab, setActiveTab] = useState<'logo' | 'watermark'>('logo');

  // Carga de imagen local a Base64
  const handleLogoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setLogoUrl(uploadEvent.target.result as string);
          setLogoEnabled(true);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleWatermarkFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setWatermarkImageUrl(uploadEvent.target.result as string);
          setWatermarkType('image');
          setWatermarkEnabled(true);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveBranding({
      logo: {
        enabled: logoEnabled,
        imageUrl: logoUrl,
        position: logoPosition,
        heightPx: logoHeight
      },
      watermark: {
        enabled: watermarkEnabled,
        type: watermarkType,
        text: watermarkText,
        imageUrl: watermarkImageUrl,
        opacity: watermarkOpacity,
        rotationDeg: watermarkRotation,
        fontSizePt: watermarkFontSize
      }
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '640px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: 'var(--color-primary)' }}>
              <Stamp size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-secondary)' }}>
                Identidad Visual & Marca de Agua
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Personaliza el membrete oficial del despacho y la seguridad del escrito
              </span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Pestañas Logo / Marca de Agua */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)', marginBottom: '1.25rem' }}>
          <button
            type="button"
            onClick={() => setActiveTab('logo')}
            style={{
              padding: '0.5rem 1rem',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'logo' ? '2px solid var(--color-primary)' : '2px solid transparent',
              color: activeTab === 'logo' ? 'var(--color-primary)' : 'var(--color-text-muted)',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <ImageIcon size={16} /> Logo / Membrete
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('watermark')}
            style={{
              padding: '0.5rem 1rem',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'watermark' ? '2px solid var(--color-primary)' : '2px solid transparent',
              color: activeTab === 'watermark' ? 'var(--color-primary)' : 'var(--color-text-muted)',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Stamp size={16} /> Marca de Agua de Fondo
          </button>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* TAB 1: LOGO */}
          {activeTab === 'logo' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' }}>
                <input
                  type="checkbox"
                  checked={logoEnabled}
                  onChange={(e) => setLogoEnabled(e.target.checked)}
                />
                <span>Habilitar Logo / Membrete en Fojas Legales</span>
              </label>

              {logoEnabled && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '0.75rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                      Cargar Archivo de Imagen del Despacho (PNG, JPG, SVG)
                    </label>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <label className="btn btn-secondary" style={{ cursor: 'pointer', fontSize: '0.8rem', padding: '0.4rem 0.75rem' }}>
                        <Upload size={14} /> Seleccionar archivo
                        <input type="file" accept="image/*" onChange={handleLogoFileUpload} style={{ display: 'none' }} />
                      </label>
                      <input
                        type="text"
                        placeholder="O pega una URL de imagen..."
                        value={logoUrl}
                        onChange={(e) => setLogoUrl(e.target.value)}
                        style={{ flex: 1, padding: '0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.8rem' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                        Alineación / Posición
                      </label>
                      <select
                        value={logoPosition}
                        onChange={(e) => setLogoPosition(e.target.value as any)}
                        style={{ width: '100%', padding: '0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.8rem' }}
                      >
                        <option value="top-right">Superior Derecha (Estándar)</option>
                        <option value="top-left">Superior Izquierda</option>
                        <option value="top-center">Superior Centro (Membrete Centrado)</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                        Altura del Logo: {logoHeight}px
                      </label>
                      <input
                        type="range"
                        min={30}
                        max={120}
                        value={logoHeight}
                        onChange={(e) => setLogoHeight(Number(e.target.value))}
                        style={{ width: '100%' }}
                      />
                    </div>
                  </div>

                  {logoUrl && (
                    <div style={{ padding: '0.5rem', backgroundColor: '#FFFFFF', border: '1px dashed #CBD5E1', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img src={logoUrl} alt="Vista previa de Logo" style={{ height: `${logoHeight}px`, maxHeight: '80px', objectFit: 'contain' }} />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MARCA DE AGUA */}
          {activeTab === 'watermark' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' }}>
                <input
                  type="checkbox"
                  checked={watermarkEnabled}
                  onChange={(e) => setWatermarkEnabled(e.target.checked)}
                />
                <span>Habilitar Marca de Agua de Fondo</span>
              </label>

              {watermarkEnabled && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '0.75rem', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                  {/* Presets Rápidos de Marca de Agua Legal */}
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                      Texto Rápido de Marca de Agua:
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.3rem' }}>
                      {['CONFIDENCIAL', 'BORRADOR', 'COPIA SIMPLE', 'EXPEDIENTE JUDICIAL', 'SOLO CONSULTA', 'PROYECTO'].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => {
                            setWatermarkType('text');
                            setWatermarkText(preset);
                          }}
                          style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1' }}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                        Tipo de Marca de Agua
                      </label>
                      <select
                        value={watermarkType}
                        onChange={(e) => setWatermarkType(e.target.value as any)}
                        style={{ width: '100%', padding: '0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.8rem' }}
                      >
                        <option value="text">Texto Legal Diagonal</option>
                        <option value="image">Escudo / Imagen de Fondo</option>
                      </select>
                    </div>

                    {watermarkType === 'text' ? (
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                          Texto Personalizado
                        </label>
                        <input
                          type="text"
                          value={watermarkText}
                          onChange={(e) => setWatermarkText(e.target.value)}
                          placeholder="Ej. CONFIDENCIAL / PROYECTO..."
                          style={{ width: '100%', padding: '0.4rem', border: '1px solid var(--color-border)', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 700 }}
                        />
                      </div>
                    ) : (
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                          Cargar Imagen de Escudo
                        </label>
                        <label className="btn btn-secondary" style={{ cursor: 'pointer', fontSize: '0.8rem', padding: '0.4rem 0.75rem', width: '100%', justifyContent: 'center' }}>
                          <Upload size={14} /> Cargar Escudo / Sello
                          <input type="file" accept="image/*" onChange={handleWatermarkFileUpload} style={{ display: 'none' }} />
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Sliders de Opacidad, Rotación y Tamaño */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginTop: '0.25rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                        Opacidad: {Math.round(watermarkOpacity * 100)}%
                      </label>
                      <input
                        type="range"
                        min={0.03}
                        max={0.35}
                        step={0.01}
                        value={watermarkOpacity}
                        onChange={(e) => setWatermarkOpacity(Number(e.target.value))}
                        style={{ width: '100%' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                        Inclinación: {watermarkRotation}°
                      </label>
                      <input
                        type="range"
                        min={-60}
                        max={60}
                        step={5}
                        value={watermarkRotation}
                        onChange={(e) => setWatermarkRotation(Number(e.target.value))}
                        style={{ width: '100%' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                        Tamaño: {watermarkFontSize}pt
                      </label>
                      <input
                        type="range"
                        min={24}
                        max={84}
                        step={2}
                        value={watermarkFontSize}
                        onChange={(e) => setWatermarkFontSize(Number(e.target.value))}
                        style={{ width: '100%' }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <CheckCircle2 size={16} /> Aplicar a Fojas del Escrito
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
