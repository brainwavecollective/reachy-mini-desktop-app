import React from 'react';
import { Box, Typography, Button, CircularProgress } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import WifiIcon from '@mui/icons-material/Wifi';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import qrCodeImage from '../../../assets/reachy-mini-access-point-QR-code.png';

export default function Step2ConnectHotspot({
  darkMode,
  textPrimary,
  textSecondary,
  reachyHotspots,
  isDaemonReachable,
  onOpenWifiSettings,
  onAutoConnect,
  isAutoConnecting = false,
  autoConnectError = null,
  isRetry = false,
}) {
  const hotspotName = reachyHotspots[0]?.ssid || 'reachy-mini-ap';
  const [copiedField, setCopiedField] = React.useState(null);

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1500);
    } catch (e) {
      console.error('Failed to copy:', e);
    }
  };

  const CredentialRow = ({ label, value, field }) => (
    <Box
      onClick={() => handleCopy(value, field)}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        py: 0.75,
        px: 1.5,
        borderRadius: '8px',
        bgcolor: darkMode ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)',
        cursor: 'pointer',
        transition: 'all 0.15s ease',
        '&:hover': {
          bgcolor: darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
        },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0.25 }}>
        <Typography
          sx={{
            fontSize: 9,
            color: textSecondary,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {label}
        </Typography>
        <Typography
          sx={{ fontSize: 13, fontWeight: 600, color: textPrimary, fontFamily: 'monospace' }}
        >
          {value}
        </Typography>
      </Box>
      {copiedField === field ? (
        <CheckIcon sx={{ fontSize: 14, color: '#22c55e' }} />
      ) : (
        <ContentCopyIcon sx={{ fontSize: 14, color: textSecondary }} />
      )}
    </Box>
  );

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      {isDaemonReachable ? (
        <>
          <Typography sx={{ fontSize: 15, fontWeight: 600, color: '#22c55e', mb: 1 }}>
            Connected to Reachy!
          </Typography>
          <Typography sx={{ fontSize: 12, color: textSecondary }}>
            Moving to WiFi configuration...
          </Typography>
        </>
      ) : (
        <>
          {/* Show retry message if coming back from failed connection */}
          {isRetry && (
            <Box
              sx={{
                mb: 2,
                p: 1.5,
                borderRadius: '8px',
                bgcolor: darkMode ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.1)',
                border: darkMode
                  ? '1px solid rgba(239, 68, 68, 0.4)'
                  : '1px solid rgba(239, 68, 68, 0.3)',
              }}
            >
              <Typography
                sx={{ fontSize: 12, color: darkMode ? '#fca5a5' : '#dc2626', lineHeight: 1.5 }}
              >
                Connection failed. Please reconnect to the Reachy hotspot to try again.
              </Typography>
            </Box>
          )}

          {/* Auto-connect description */}
          <Typography sx={{ fontSize: 13, color: textPrimary, mb: 2, lineHeight: 1.5 }}>
            We need to connect to your Reachy's hotspot to configure its WiFi.
          </Typography>

          {/* Primary: Auto-connect button */}
          <Button
            variant="contained"
            startIcon={
              isAutoConnecting ? (
                <CircularProgress size={16} sx={{ color: '#fff' }} />
              ) : (
                <WifiIcon sx={{ fontSize: 18 }} />
              )
            }
            onClick={onAutoConnect}
            disabled={isAutoConnecting}
            fullWidth
            sx={{
              fontSize: 13,
              fontWeight: 600,
              textTransform: 'none',
              bgcolor: '#FF9500',
              color: '#fff',
              py: 1,
              borderRadius: '10px',
              mb: 1,
              '&:hover': {
                bgcolor: '#e68600',
              },
              '&.Mui-disabled': {
                bgcolor: 'rgba(255, 149, 0, 0.5)',
                color: 'rgba(255, 255, 255, 0.7)',
              },
            }}
          >
            {isAutoConnecting ? 'Connecting...' : `Connect to ${hotspotName}`}
          </Button>

          {/* Auto-connect error */}
          {autoConnectError && (
            <Typography sx={{ fontSize: 11, color: '#ef4444', mb: 1 }}>
              {autoConnectError}
            </Typography>
          )}

          {/* Secondary: Manual option */}
          <Button
            variant="text"
            endIcon={<OpenInNewIcon sx={{ fontSize: 14 }} />}
            onClick={onOpenWifiSettings}
            fullWidth
            sx={{
              fontSize: 11,
              fontWeight: 500,
              textTransform: 'none',
              color: textSecondary,
              py: 0.5,
              borderRadius: '10px',
              mb: 1.5,
              '&:hover': {
                color: '#FF9500',
                bgcolor: 'rgba(255, 149, 0, 0.08)',
              },
            }}
          >
            Or connect manually via WiFi Settings
          </Button>

          {/* Credentials (collapsed, for manual users) */}
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              mb: 2,
            }}
          >
            <Box
              sx={{
                bgcolor: '#fff',
                p: 0.75,
                borderRadius: '8px',
                width: 70,
                height: 70,
                flexShrink: 0,
                boxShadow: darkMode ? '0 4px 12px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.1)',
              }}
            >
              <img
                src={qrCodeImage}
                alt="QR Code"
                style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain' }}
              />
            </Box>
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <CredentialRow label="Network" value={hotspotName} field="network" />
              <CredentialRow label="Password" value="reachy-mini" field="password" />
            </Box>
          </Box>

          {/* Detection status */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <CircularProgress size={12} sx={{ color: '#FF9500' }} />
            <Typography sx={{ fontSize: 11, color: textSecondary }}>
              Waiting for connection to Reachy...
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );
}
