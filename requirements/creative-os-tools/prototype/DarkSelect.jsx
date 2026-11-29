import React from 'react';
import {Select,ConfigProvider,theme} from 'antd';
export default function DarkSelect(props){return <ConfigProvider theme={{algorithm:theme.darkAlgorithm,token:{colorPrimary:'#a99bff',borderRadius:8,fontSize:12}}}><Select {...props}/></ConfigProvider>}
