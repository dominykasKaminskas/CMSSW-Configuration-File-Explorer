// React
import { useEffect, useState, useRef } from 'react';
import React from 'react';

// Material UI
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { ThemeProvider, CssBaseline } from '@mui/material';

// MUI X
import { RichTreeView } from '@mui/x-tree-view/RichTreeView';

// Pyodide
import { loadPyodide, version } from "pyodide";

// Custom components
import UploadButton from './components/UploadButton';
import Header from './components/Header';
import { ColorModeContext, useMode } from './theme';
import LoadingBackdrop from './components/LoadingBackdrop';

// React arborist
import { Tree } from "react-arborist";
import Arborist from "./components/Arborist";
import './styles.css';

export default function App() {

	const [originalSrc, setOriginalSrc] = useState();
	const [processedSrc, setProcessedSrc] = useState();
	const [uploadBtnDisabled, setUploadBtnDisabled] = useState(true);
	const [processBtnDisabled, setProcessBtnDisabled] = useState(true);

	const [theme, colorMode] = useMode();

	// Loading backdrop
	const [backdrop, setBackdrop] = React.useState(false);
	const [loading, setLoading] = React.useState({backdrop: false, config: false, parse: false});
  const [success, setSuccess] = React.useState({config: false, parse: false});

	const codeRef = useRef();
	const mainPythonRef = useRef();
	const configPythonRef = useRef();

	const [text, setText] = useState();

	async function read_file(text_file) {
	  fetch(text_file)
	    .then((response) => response.text())
	    .then((textContent) => {
	      setText(textContent);
	    });
	  return text || "empty";
	}

	const handleUpload = async e => {
		const file = e.target.files[0];
		const reader = new FileReader();
		reader.onload = async () => {
			setOriginalSrc(reader.result);
			codeRef.current = reader.result;
			setProcessBtnDisabled(false);
		}
		reader.readAsText(file);
	}

	const handleProcess = async () => {
		// Loading backdrop
    setBackdrop(true);
    setLoading({config: true});
		let pyodide = await loadPyodide({
			indexURL: `${window.location.origin}/pyodide`,
		});

		await pyodide.loadPackage("uploads/cmssw_14.1.0_pre4-0-py3-none-any.whl");
		await pyodide.loadPackage("uploads/future-1.0.0-py3-none-any.whl");

		console.log("running config");
		let start = performance.now();
	  await pyodide.runPython(originalSrc);
	  let stop = performance.now();
    let loadingTime = (stop - start) / 1000.0;
    let process = pyodide.globals.get('process');
    // TODO: display on screen through state
    console.log(`process "${process.name_()}" loaded in ${loadingTime.toFixed(1)} seconds.`);

    // Loading backdrop
    setSuccess({config: true});
    setLoading({config: false});
    setLoading({parse: true});

    start = performance.now();
		await fetch('./uploads/parser.py')
	    .then((r) => r.text())
	    .then(text  => {
				const config_result = pyodide.runPython(text);
				let start_2 = performance.now();
				setProcessedSrc(JSON.parse(config_result));
				let stop_2 = performance.now();
				let loadingTime2 = (stop_2 - start_2) / 1000.0;
				console.log(`json parse loaded in ${loadingTime2.toFixed(1)} seconds.`);
	    });
		
		stop = performance.now();
		loadingTime = (stop - start) / 1000.0;
		console.log(`config parse loaded in ${loadingTime.toFixed(1)} seconds.`);

		// Loading backdrop
    setSuccess({parse: true});
    setLoading({parse: false});
    setBackdrop(false);
	}

	useEffect(() => {
		(async () => {
			if (!mainPythonRef.current) {
		    	console.log('Loading main()');
		    	mainPythonRef.current = true;
		    	setUploadBtnDisabled(false);
		  	}
		})();
	}, []);

	return (
		<ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
      	<CssBaseline /> 
        <div className="app">
					<Header title="CMSSW Configuration File Explorer"/>
					<Stack direction="row">
						<Arborist python_data={processedSrc}/>
						<div>
							<Stack direction="row" spacing={2} sx={{m: 2}}>
								<UploadButton onChange={handleUpload} disabled={uploadBtnDisabled} />
			      		<Button variant="contained" color="inherit" size="medium" disabled={processBtnDisabled} onClick={handleProcess}>Process</Button>
			      	</Stack>
							<div>
								<LoadingBackdrop backdrop={backdrop} loading={loading} success={success}/>
							</div>
						</div>
					</Stack>
	    	</div>
	    </ThemeProvider>
    </ColorModeContext.Provider>
  );
}