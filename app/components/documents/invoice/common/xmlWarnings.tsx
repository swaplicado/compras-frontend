import React, { useEffect } from "react";
import { Tooltip } from 'primereact/tooltip';
import { useTranslation } from 'react-i18next';

interface XmlWarningsProps {
    xmlValidateErrors: any
}

const renderMessage = (message: any) => {
    if (typeof message !== 'string') return message;

    const lines = message.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
    const mainText = lines.filter((l) => !l.startsWith('•')).join(' ');
    const bullets = lines.filter((l) => l.startsWith('•')).map((l) => l.replace(/^•\s*/, ''));

    if (bullets.length === 0) return message;

    return (
        <>
            {mainText}
            <ul className="mt-1 mb-0">
                {bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                ))}
            </ul>
        </>
    );
};

export const XmlWarnings = ( props: XmlWarningsProps ) => {
    const { t } = useTranslation('invoices');
    const { t: tCommon } = useTranslation('common');

    return (
        <>
            {(props.xmlValidateErrors.warnings?.length > 0 || props.xmlValidateErrors.extraWarnings?.length > 0) && (
                <div className="field col-12 md:col-12">
                    <div className="formgrid grid">
                        <div className="col">
                            <label>{t('uploadDialog.xml_warnings.label')}</label>
                            &nbsp;
                            <Tooltip target=".custom-target-icon" />
                            <i
                                className="custom-target-icon bx bx-help-circle p-text-secondary p-overlay-badge"
                                data-pr-tooltip={t('uploadDialog.xml_warnings.tooltip')}
                                data-pr-position="right"
                                data-pr-my="left center-2"
                                style={{ fontSize: '1rem', cursor: 'pointer' }}
                            ></i>
                            <ul>
                                {props.xmlValidateErrors.warnings?.map((warnings: any, index: number) => (
                                    <li key={index} className="col-12 md:col-12">
                                        <i className='bx bxs-error' style={{color: '#FFD700'}}></i>
                                        &nbsp;&nbsp;
                                        {renderMessage(warnings)}
                                    </li>
                                ))}
                                {props.xmlValidateErrors.extraWarnings?.map((warnings: any, index: number) => (
                                    <li key={index} className="col-12 md:col-12">
                                        <i className='bx bxs-error' style={{color: '#FFD700'}}></i>
                                        &nbsp;&nbsp;
                                        {renderMessage(warnings)}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {!props.xmlValidateErrors.isValid && props.xmlValidateErrors.errors?.length > 0 && (
                <div className="field col-12 md:col-12">
                    <div className="formgrid grid">
                        <div className="col">
                            <label>{t('uploadDialog.xml_errors.label')}</label>
                            &nbsp;
                            <Tooltip target=".custom-target-icon" />
                            <i
                                className="custom-target-icon bx bx-help-circle p-text-secondary p-overlay-badge"
                                data-pr-tooltip={t('uploadDialog.xml_errors.tooltip')}
                                data-pr-position="right"
                                data-pr-my="left center-2"
                                style={{ fontSize: '1rem', cursor: 'pointer' }}
                            ></i>
                            <ul>
                                {(Array.isArray(props.xmlValidateErrors?.errors) 
                                    ? props.xmlValidateErrors.errors 
                                    : props.xmlValidateErrors?.errors 
                                        ? [props.xmlValidateErrors.errors] 
                                        : []
                                ).map((error: any, index: number) => (
                                    <li key={index} className="col-12 md:col-12 text-red-500">
                                        <i className='pi pi-times' style={{color: 'red'}}></i>
                                        &nbsp;&nbsp;{renderMessage(error)}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}