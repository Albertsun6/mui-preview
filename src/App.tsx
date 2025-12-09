import { useMemo, useState } from 'react'
import {
  AppBar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Container,
  CssBaseline,
  Divider,
  FormControlLabel,
  IconButton,
  Paper,
  Slider,
  Stack,
  Switch,
  Tab,
  Tabs,
  TextField,
  ThemeProvider,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  Typography,
  createTheme,
} from '@mui/material'
import { DarkMode, LightMode, Refresh } from '@mui/icons-material'
import './App.css'

function App() {
  const [mode, setMode] = useState<'light' | 'dark'>('light')
  const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium')
  const [tab, setTab] = useState(0)
  const [name, setName] = useState('Material UI')
  const [volume, setVolume] = useState(40)

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode },
        shape: { borderRadius: 10 },
      }),
    [mode],
  )

  const handleModeChange = () =>
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'))

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="app-shell">
        <AppBar position="sticky" color="primary" enableColorOnDark>
          <Toolbar className="toolbar">
            <Typography variant="h6" component="div">
              MUI 样式与交互预览
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <IconButton color="inherit" onClick={() => setName('Material UI')}>
                <Refresh />
              </IconButton>
              <IconButton color="inherit" onClick={handleModeChange}>
                {mode === 'light' ? <DarkMode /> : <LightMode />}
              </IconButton>
            </Stack>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" className="content">
          <Stack spacing={3}>
            <Paper variant="outlined" className="section">
              <Typography variant="h6" gutterBottom>
                按钮与状态
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                <Button variant="contained" size={size}>
                  主要按钮
                </Button>
                <Button variant="outlined" size={size}>
                  次级按钮
                </Button>
                <Button variant="text" size={size}>
                  文本按钮
                </Button>
                <ToggleButtonGroup
                  value={size}
                  exclusive
                  onChange={(_, val) => val && setSize(val)}
                  size="small"
                >
                  <ToggleButton value="small">S</ToggleButton>
                  <ToggleButton value="medium">M</ToggleButton>
                  <ToggleButton value="large">L</ToggleButton>
                </ToggleButtonGroup>
              </Stack>
            </Paper>

            <Paper variant="outlined" className="section">
              <Typography variant="h6" gutterBottom>
                表单与输入
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                <TextField
                  label="项目名称"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  helperText="随便输入试试"
                />
                <FormControlLabel
                  control={<Switch checked={mode === 'dark'} onChange={handleModeChange} />}
                  label={mode === 'dark' ? '深色模式' : '浅色模式'}
                />
                <Box sx={{ width: 220 }}>
                  <Typography gutterBottom>音量（Slider）</Typography>
                  <Slider
                    value={volume}
                    onChange={(_, val) => setVolume(val as number)}
                    valueLabelDisplay="auto"
                  />
                </Box>
              </Stack>
            </Paper>

            <Paper variant="outlined" className="section">
              <Typography variant="h6" gutterBottom>
                标签页与标签
              </Typography>
              <Tabs value={tab} onChange={(_, value) => setTab(value)} allowScrollButtonsMobile>
                <Tab label="设计" />
                <Tab label="组件" />
                <Tab label="主题" />
              </Tabs>
              <Divider sx={{ my: 2 }} />
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip label="Filled" color="primary" />
                <Chip label="Outlined" variant="outlined" />
                <Chip label="Success" color="success" />
                <Chip label="Clickable" color="secondary" clickable />
              </Stack>
            </Paper>

            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  组件组合示例
                </Typography>
                <Typography color="text.secondary" paragraph>
                  使用 MUI 的主题、布局与常用组件快速搭建交互式界面。切换顶部的模式开关可查看暗色/亮色差异。
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Chip label={`当前模式：${mode}`} color="info" />
                  <Chip label={`输入值：${name || '（空）'}`} color="warning" />
                  <Chip label={`音量：${volume}`} variant="outlined" />
                </Stack>
              </CardContent>
              <CardActions>
                <Button size="small">了解更多</Button>
                <Button size="small" variant="contained">
                  立即体验
                </Button>
              </CardActions>
            </Card>
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default App
