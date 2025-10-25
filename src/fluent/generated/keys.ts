import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '5dbdec77590c4732ae68459bd065920f'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '02394cb3ce8949fd83c2d458394f5d28'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '56084ea5417247e084348aa4a7fc7cb2'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '5b2940a6caa4474f8e71681d4ad8b9b3'
                    }
                    'pdf-builder-page': {
                        table: 'sys_ui_page'
                        id: '2808cf435a18465fa7cfd67cd1a49597'
                    }
                    PDFGenerator: {
                        table: 'sys_script_include'
                        id: '44310d2386c54ca7afb7309ef4069dea'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '922a6ee163384b2fb907f24fc7e8aea1'
                    }
                    'src_server_script-includes_pdf-generator_js': {
                        table: 'sys_module'
                        id: '687ba1731c91474a95422a8aeaed44f1'
                    }
                    'x_984044_pdf_build/main': {
                        table: 'sys_ux_lib_asset'
                        id: 'fb24adc6967d42f0af3ed79cf9e44cb1'
                    }
                    'x_984044_pdf_build/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: 'cf8c009e1bc6433296a3ac501e96814f'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '01df119d4d3e4a409aff58b9cf9a3a42'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'css_code'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0f8ddc9736b4448f83db91ca0ea3cd1e'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '17c7765cdce34928b17e88f1dbb95c37'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '185cc61641084aef8f715a2f0930bf3b'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'html_code'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '205b5c0bbbe14d33bd94c33540352573'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2e2efb68a2c345aa9298dab70705db59'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'last_modified'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '43fd72d8d26b4ae5b1f3a6aaf0dc1476'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'is_template'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '491f9c0651474236899cc2eeec073ce1'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4fb17e22cafe43198eb09783fddef683'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'layout_data'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '59264ce66966400fab994bfa33811113'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'html_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6040c6945bdf429798f8b46bf4115def'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '67bb5fab08994579b6654aa728c4d5b1'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '700d71267da34cecb2187dd38e84781c'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'created_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '79f056a757804fe591d50d938d9139f9'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'is_template'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b75c0f7f50a4fcebd07d53b5e4db4bd'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'last_modified'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '82783b18d43d43df842acd829b9f2b91'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'is_template'
                            value: 'system_template'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '838e347909c5424a9f75d4a2c1231c7b'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'is_template'
                            value: 'user_layout'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '89981eea991b4b7f8745527f5d2e36d8'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8f6de7424f1942e6bd4bcfc6038e5532'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'css_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9502c1b879824246b064755d287489da'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'is_template'
                            value: 'shared_template'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '997ebf3b29004463a7c0d622bb56af4b'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ae148de9c7d541518c01ca00660d47ba'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'af6dc494e3fc4ea7b2c25e837d6a03b2'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'created_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c2dbe4b50df64b40958fa3e171531233'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'version'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c5be18ffc3fa46c9a225b0a1978fb80c'
                        key: {
                            name: 'x_984044_pdf_build_layout'
                            element: 'layout_data'
                        }
                    },
                ]
            }
        }
    }
}
