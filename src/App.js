import logo from './logo.svg';
import './App.css';
import MobileTable from './mobiletable'
import Table from './table.jsx'
import { Fragment, useEffect, useState } from 'react';
import KFSDK from "@kissflow/lowcode-client-sdk";

const isAndroid = () => {
  return navigator.userAgent.toLowerCase().indexOf("android") > -1;
};

const isIOS = () => {
  return ["iPad", "iPhone", "iPod"].includes(navigator.platform);
};

const isMobile = () => {
  return isAndroid() || isIOS();
};

function App() {

 
  
  const [kf, setKf] = useState();

  useEffect(() => {
    setTimeout(() => {
      loadKfSdk();
    }, 200);
  }, []);

  async function loadKfSdk() {
    let kf = await KFSDK.initialize();
    window.kf = kf;
    setKf(kf);
  }
  if(isMobile())
  {
    console.info("mobile view");
  return <Fragment>{kf && <MobileTable />}</Fragment>; }
  else {
    console.info("web view");
    return <Fragment>{kf && <Table />}</Fragment>;
  }
}

 

export default App;
