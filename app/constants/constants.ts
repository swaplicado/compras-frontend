const constants = {
    // Rutas para la api de axios
    API_AXIOS_POST: '/api/axios/post',
    API_AXIOS_GET: '/api/axios/get',
    API_AXIOS_PATCH: '/api/axios/patch',
    API_AXIOS_DELETE: '/api/axios/delete',

    //timeout para las peticiones axios (de momento no se usa)
    TIMEOUT: 5000,

    //tiempo de vida de los toasts
    LIFE_TOAST_LONG: 30000, 
    LIFE_TOAST_MEDIUM: 10000,
    LIFE_TOAST_SHORT: 5000,

    //Array de ids de roles
    ROLES: {
        ADMINISTRADOR_ID: 6,
        COMPRADOR_ID: 2,
        CONTADOR_ID: 3,
        PAGADOR_ID: 4,
        PROVEEDOR_ID: 5,
    },
    
    //Rutas de peticiones backend (transactions-backend, users-backend, compras-backend, etc.)
    ROUTE_GET_DPS_BY_PARTNER_ID : '/transactions/documents/list-doc-by-partner/',
    ROUTE_GET_DPS_BY_AREA_ID: '/transactions/documents/list-doc-by-functional-area/',
    ROUTE_DOWNLOAD_FILES_DPS: '/transactions/documents/download-zip/',
    ROUTE_GET_DPS_LIMIT_DATES: '/transactions/upload-deadline/check-deadline/',
    ROUTE_GET_PARTNERS: '/transactions/partners/',
    ROUTE_GET_COMPANIES: '/transactions/partners/list-companies/',
    ROUTE_GET_REFERENCES: '/transactions/references/by-partner/',
    ROUTE_GET_CURRENCIES: '/transactions/currencies/',
    ROUTE_GET_FISCAL_REGIMES: '/transactions/fiscal-regimes/',
    ROUTE_GET_SUPPLIERS: '/transactions/suppliers/',
    ROUTE_GET_SUPPLIER_ZONES: '/transactions/supplier-zones/',
    ROUTE_GET_URL_FILES_DPS: '/transactions/documents/signed-urls/',
    ROUTE_GET_PAYMENT_METHODS: '/transactions/payment-methods/',
    ROUTE_GET_USE_CFDI: '/transactions/cfdi-uses/',
    ROUTE_GET_AREAS: '/transactions/fuctional-area/by-user/',
    ROUTE_GET_FLOW_AUTHORIZATIONS: '/transactions/flow-models-by',
    ROUTE_GET_DPS_AUTHORIZATION: '/transactions/user-documents/',
    ROUTE_GET_PAYMENTS_BY_AREA_ID: '/transactions/payments/by-functional-area/',
    ROUTE_GET_PAYMENTS_BY_PARTNER_ID: '/transactions/payments/by-partner/',
    ROUTE_GET_DPS_AUTHORIZATIONS_BY_FUNCTIONAL_AREA: '/transactions/my-document-auth/',
    ROUTE_GET_LIST_DOC_FILES: '/transactions/documents/list-doc-files/',
    ROUTE_GET_LIST_PARTNERS: '/transactions/partner-users/',
    ROUTE_GET_LIST_FILES_PAYMENTS: '/transactions/payments/signed-urls-payment/',
    ROUTE_GET_HISTORY_AUTH: '/transactions/get-history-authorization',
    ROUTE_GET_PAYMENTS_EXEC: '/transactions/payments/select-payments-exec/',
    ROUTE_GET_PAYMENTS_EXEC_DETAILS: '/transactions/documents/payments/',
    ROUTE_GET_PAYMENTS_EXEC_DETAILS_ENTRIES: '/transactions/documents/payments-with-entries/',
    ROUTE_GET_PAYMENTS_PLUS_DOC: '/transactions/payments/select-payments-exc-plus-document/',
    ROUTE_GET_COUNTRIES: '/transactions/countries/',
    ROUTE_GET_PARTNERS_TO_ACCEPT: '/transactions/partner-applying/filtered/',
    ROUTE_GET_FILES_PARTNERS: '/transactions/partner-applying/signed-urls/',
    ROUTE_GET_DOWNLOAD_FILES_PARTNERS: '/transactions/partner-applying/download-zip/',
    ROUTE_GET_PARTNER_APPLYING_BY_UUID: '/transactions/partner-applying/by-uuid/',
    ROUTE_GET_PARTNER_IN_AUTHORIZATION: '/transactions/applying-auth/',
    ROUTE_GET_INVOICES_NC: '/transactions/documents/select-doc-uncovered/',
    ROUTE_GET_INVOICES_TO_REVIEW_NC: '/transactions/documents/get-documents/',
    ROUTE_GET_PANEL_DATA: '/transactions/get-panel-data/',
    ROUTE_GET_OC_JSON: '/transactions/documents/get-json-doc/', //doc_id
    ROUTE_GET_PAYMENT_DAYS: '/transactions/payment-days/',
    ROUTE_GET_PARTNER_PAYMENT_DAY: '/transactions/partner-payment-day/',
    ROUTE_GET_ADVANCE_APPLICATION: '/transactions/advance-application-list',
    ROUTE_GET_CRP_PENDING_BY_PARTNER: '/transactions/partners/can-upload-for-payment/',
    ROUTE_GET_LAST_DAY_PAYMENT: '/transactions/last-day-payment',
    ROUTE_GET_INFO_DOC: '/transactions/documents/get-info-doc/',
    ROUTE_GET_ACCOUNT_STATE_PDF: '/transactions/partners/get_account_state_pdf',
    ROUTE_GET_ACCOUNT_STATE_INSTRUCTIONS: '/transactions/partners/get_account_state_instructions/',
    ROUTE_GET_OPEX: '/transactions/get-accounting-tags',
    ROUTE_GET_PROCESSING_TYPE: '/transactions/get-processing-type',
    ROUTE_GET_DEADLINE: '/transactions/upload-deadline/year-deadline/',
    ROUTE_GET_CAN_UPLOAD_INVOICE_WITHOUT_OC: '/transactions/can-upload-invoice-without-oc',
    ROUTE_GET_CAN_UPLOAD_DOCS: '/transactions/can-upload-docs',
    ROUTE_GET_VALIDATE_REFERENCE_BALANCE: '/transactions/validate-reference-balance/',
    ROUTE_GET_USERS: '/transactions/users/list',
    ROUTE_GET_PARTNERS_VS_AREAS: '/transactions/partner-with-areas/',

    ROUTE_GET_DOCUMENT_EXTRA_DATA: '/transactions/extra-data/',

    ROUTE_COMPARE_FILES: '/pages/compareFiles/',
    ROUTE_SEE_FILES: '/pages/seeFiles/',

    // ROUTE_POST_VALIDATE_XML: '/transactions/documents/validate-xml/',
    ROUTE_POST_VALIDATE_XML: '/transactions/documents/xml_validator/',
    ROUTE_POST_DOCUMENT_TRANSACTION: '/transactions/document-transaction/',
    ROUTE_POST_START_AUTHORIZATION: '/transactions/start-authorization/',
    ROUTE_POST_AUTHORIZE_RESOURCE: '/transactions/authorize-resource/',
    ROUTE_POST_REJECT_RESOURCE: '/transactions/reject-resource/',
    ROUTE_POST_VALIDATE_XML_CRP: '/transactions/documents/validate-xml-rp/',
    ROUTE_POST_CREATE_CRP: '/transactions/document-transaction-rp/',
    ROUTE_POST_UPDATE_CRP: '/transactions/documents/update-payments/',
    ROUTE_POST_CREATE_PARTNER: '/transactions/partner-applying/create/',
    ROUTE_POST_UPDATE_PARTNER: '/transactions/partner-applying/edit/',
    ROUTE_POST_ACCOUNT_STATES: '/transactions/partners/account-state/',
    ROUTE_POST_VALIDATE_XML_NC: '/transactions/documents/validate-xml-nc/',
    ROUTE_POST_NC: '/transactions/document-transaction-nc/',
    ROUTE_POST_CANCEL_FLOW: '/transactions/cancel-flow/',
    ROUTE_POST_SAVE_DEADLINE: '/transactions/upload-deadline/create-or-update/',
    ROUTE_POST_VALIDATE_WAYBILL_SUPPLEMENT: '/transactions/documents/validate-waybill-supplement/',
    ROUTE_POST_GET_AVAILABLE_CREDIT_NOTE_TYPE: '/transactions/get-available-creditnote-type',
    ROUTE_POST_CHANGE_PARTNER_PROCESSING_TYPE: '/transactions/partner-processing-type/',
    ROUTE_POST_CHANGE_USER_UPLOAD_INVOICE_WITH_OUT_OC: '/transactions/invoice-without-oc-permission/',
    ROUTE_POST_SET_PARTNER_AREAS: '/transactions/partner-areas-sync/',

    //Constantes de estados de las facturas
    REVIEW_ACCEPT: 'O',
    REVIEW_REJECT: 'R',
    REVIEW_PENDING: 'P',
    REVIEW_ACCEPT_ID: 9,
    REVIEW_REJECT_ID: 8,
    REVIEW_PROCESS_ID: 2,
    REVIEW_PENDING_ID: 1,

    //Constantes de datatables
    TABLE_ROWS: [10, 25, 50],
    TABLE_DEFAULT_ROWS: 10,

    //pais id
    COUNTRIES: {
        MEXICO_ID: 150
    },

    //monedas id
    CURRENCIES: {
        MXN: 102
    },

    //Constantes para los archivos
    maxFilesSize: 25 * 1024 * 1024, // 20 MB
    maxFileSizeForHuman: '25 MB',
    maxFilesSizeProv: 40 * 1024 * 1024,
    maxFilesSizeProvForHuman: '40 MB',
    allowedExtensions: ['application/pdf', 'text/xml', 'image/png', 'image/jpg', 'image/jpeg', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
    allowedExtensionsNames: 'application/pdf, text/xml, image/png, image/jpg, image/jpeg, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    allowedExtensionsLabel: 'PDF, XML, PNG, JPG, JEPG, XLS, XLSX',
    allowedExtensionsPrepay: ['application/pdf', 'text/xml', 'image/png', 'image/jpg', 'image/jpeg'],
    allowedExtensionsNamesPrepay: 'application/pdf, text/xml, image/png, image/jpg, image/jpeg',
    allowedExtensionsLabelPrepay: 'PDF, XML, PNG, JPG, JEPG',
    allowedExtensionXmlLabel: 'XML',
    maxUnitFile: 5 * 1024 * 1024,
    maxUnitFileForHuman: '5 MB',
    maxUnitImage: 10 * 1024 * 1024,
    maxUnitImageForHuman: '10 MB',

    //catalogo de regimen fiscal
    CAT_FISCAL_REGIME: [
        { id: 'NA', name: '(No aplica)' },
        { id: 601, name: 'General de Ley Personas Morales' },
        { id: 603, name: 'Personas Morales con Fines no Lucrativos' },
        { id: 605, name: 'Sueldos y Salarios e Ingresos Asimilados a Salarios' },
        { id: 606, name: 'Arrendamiento' },
        { id: 607, name: 'Régimen de Enajenación o Adquisición de Bienes' },
        { id: 608, name: 'Demás ingresos' },
        { id: 610, name: 'Residentes en el Extranjero sin Establecimiento Permanente en México' },
        { id: 611, name: 'Ingresos por Dividendos (socios y accionistas)' },
        { id: 612, name: 'Personas Físicas con Actividades Empresariales y Profesionales' },
        { id: 614, name: 'Ingresos por intereses' },
        { id: 615, name: 'Régimen de los ingresos por obtención de premios' },
        { id: 616, name: 'Sin obligaciones fiscales' },
        { id: 620, name: 'Sociedades Cooperativas de Producción que optan por diferir sus ingresos' },
        { id: 621, name: 'Incorporación Fiscal' },
        { id: 622, name: 'Actividades Agrícolas, Ganaderas, Silvícolas y Pesqueras' },
        { id: 623, name: 'Opcional para Grupos de Sociedades' },
        { id: 624, name: 'Coordinados' },
        { id: 625, name: 'Régimen de las Actividades Empresariales con ingresos a través de Plataformas Tecnológicas' },
        { id: 626, name: 'Régimen Simplificado de Confianza' }
    ],

    //Tipo de documento
    DOC_TYPE_INVOICE: 41,
    DOC_TYPE_OC: 21,
    DOC_TYPE_CRP: 51,
    DOC_TYPE_NC: 46,
    DOC_TYPE_PP: 52,

    //Clase de transacciòn
    TRANSACTION_CLASS_COMPRAS: 1,
    TRANSACTION_CLASS_VENTAS: 2,

    //Tipo de entidad
    ENTITY_TYPE_PERSON: 1,
    ENTITY_TYPE_ORGANITATION: 2,

    //id de sistema externo
    ID_EXTERNAL_SYSTEM: 1,

    //id de modelo de flujo de autorizaciones
    ID_MODEL_TYPE_DPS: 1,

    //tipo de recurso en autorizaciones
    RESOURCE_TYPE_PUR_INVOICE: 4,
    RESOURCE_TYPE_PAYMENTS: 11,
    RESOURCE_TYPE_PROVIDER: 21,
    RESOURCE_TYPE_CRP: 16,
    RESOURCE_TYPE_NC: 6,
    RESOURCE_TYPE_OC: 3,
    RESOURCE_TYPE_PP: 12,

    //estatus de pagos
    PAYMENT_STATUS_NEW_ID: 1,
    PAYMENT_STATUS_IN_AUTH_ID: 2,
    PAYMENT_STATUS_REJECTED_ID: 3,
    PAYMENT_STATUS_PROGRAMED_ID: 4,
    PAYMENT_STATUS_EXECUTED_ID: 5,
    PAYMENT_STATUS_NOTIFIED_ID: 6,
    PAYMENT_STATUS_COMP_ID: 7,
    PAYMENT_STATUS_CANCELED_ID: 9,

    //estatus auth de proveedores
    PARTNER_AUTH_NEW_ID: 1,
    PARTNER_AUTH_REJECTED_ID: 3,

    //flows ids
    FLOW_AUTH_PARTNER: 17,
    FLOW_AUTH_CRP: 17,
    FLOW_AUTH_NC: 17,
    FLOW_AUTH_PP: 1,

    //Calendar
    MONTHS_BACK_LIMIT: 6,

    //Tipos de documento para validacion de xml
    XML_TYPE_INVOICE: 1,
    XML_TYPE_NC: 2,
    XML_TYPE_CRP: 3,
    XML_TYPE_FLETE: 4,
    XML_TYPE_COMPRA: 5,

    //Tipos de referencia
    REFERENCE_TYPE_GOC: 21,
    REFERENCE_TYPE_OC: 22,
    REFERENCE_TYPE_TICKET: 91,

    //Processing type para facturas
    PROCESSING_TYPE_INVOICE_FLETE: 11,
    PROCESSING_TYPE_INVOICE_COMPRA: 12,

    //area compras aguacate
    AREA_COMPRAS_AGUACATE: 4,
    AREA_AME_NO_APLICA: 17,

    //Uso de cfdi de activo fijo
    USE_CFDI_ACTIVO_FIJO: ['I01', 'I02', 'I03', 'I04', 'I05', 'I06', 'I07', 'I08'],

    //Prefijos de claves de conceptos de activo fijo
    PREFIXES_ACTIVO_FIJO: ['ADI', 'AEC', 'AED', 'AET', 'AMCP', 'AME', 'AMU', 'AMM', 'ATE'],

    //Constantes de tipo de egreso
    ACTIVO_FIJO: 'ACTIVO FIJO',
    GASTO: 'GASTO',

    //Valores para el filtro de activo fijo
    USE_CFDI_ACTIVO_FIJO_FILTER_OPTIONS: [
        { label: 'Todos', value: 'all' },
        { label: 'Gastos', value: 'no' },
        { label: 'Activo fijo', value: 'yes' }
    ],

    //codigos de aceptación de facturas
    INVOICE_ACCEPTANCE_PENDING: 1,
    INVOICE_ACCEPTANCE_PROCESSING: 2,
    INVOICE_ACCEPTANCE_REJECTED: 8,
    INVOICE_ACCEPTANCE_ACCEPTED: 9,
    //codigos de autorización de facturas
    INVOICE_AUTH_PENDING: 1,
    INVOICE_AUTH_PROCESSING: 2,
    INVOICE_AUTH_REJECTED: 8,
    INVOICE_AUTH_ACCEPTED: 9,

    MAX_LENGTH_TEXT_AREA: 1000,

    AETH: 'erp_aeth',
    AMESA: 'erp_amesa',
    OPE: 'erp_otsa',
    SWAP: 'erp_sasa',

    AETH_ID: 2852,
    AMESA_ID: 2217,
    OPE_ID: 1211,
    SWAP_ID: 1603,

    AETH_ID_LOCAL: 459,
    AMESA_ID_LOCAL: 253,

    USERS_CAN_CONFIG: [460, 462, 463, 3047]
}

export default constants;