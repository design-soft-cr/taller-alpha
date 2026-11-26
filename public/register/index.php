<?php
require_once("Controller/RegisterController.php");
include('constant.php');
$RegisterController = new RegisterController();
$product_id = Constante::PRODUCT_ID;

if (isset($_GET['product_id'])) {
    $product_id = $_GET['product_id'];
}
$data = $RegisterController->get_data($product_id);
$company_type_id = Constante::COMPANY_TYPE_ID;
$url = "https://" . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
$base_url = "https://talleralpha.com/register";
$thumbnail_image = $base_url . "/public/images/Thumnail-register-talleralpha.png";

$default_data = isset($data['default_data']) ? $data['default_data'] : new stdClass();
$application_color = isset($data['color_aplication']) ? $data['color_aplication'] : '#00A65A';

$parameter = null;
if (isset($_GET['data']) && $_GET['data'] !== '') {
    $parameter = json_decode(base64_decode($_GET['data']));
}


//  if(!isset($parameter->montoDolar) || !is_numeric($parameter->montoDolar)){
//      header('Location: '.'https://posmovi.com/');
//  }
?>


<!doctype html>
<html lang="en">

<head>

    <meta charset="utf-8">
    <meta http-equiv="x-ua-compatible" content="ie=edge">
    <title>Registro de Licencia Taller Alpha | ERP para Talleres Automotriz, Motos y Enderezado</title>
    <meta name="title" content="Registro de Licencia Taller Alpha | ERP para Talleres Automotriz, Motos y Enderezado">
    <meta name="description" content="Registro de licencia Taller Alpha: ERP todo-en-uno para talleres automotrices, motos, enderezado y pintura. Facturación electrónica 4.4, inventario, recordatorios WhatsApp, tienda online y contabilidad integrada. Sistema multiplataforma.">
    <meta name="keywords" content="registro taller alpha, activar licencia taller alpha, software para talleres, ERP talleres, software taller automotriz, software taller motos, enderezado y pintura, facturación electrónica 4.4, órdenes de trabajo, inventario taller, recordatorios WhatsApp, tienda online taller, contabilidad taller, sistema multiplataforma">
    <meta name="author" content="DesignSoft CR">
    <meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1">
    <link rel="canonical" href="https://talleralpha.com/register">
    <link rel="alternate" href="https://talleralpha.com/register" hreflang="es-cr">
    <meta property="og:type" content="website">
    <meta property="og:url" content="<?php echo $base_url; ?>">
    <meta property="og:title" content="Registro de Licencia Taller Alpha | ERP para Talleres Automotriz, Motos y Enderezado">
    <meta property="og:description" content="Registro Taller Alpha: ERP completo con facturación electrónica 4.4, inventario, recordatorios WhatsApp, tienda online y contabilidad integrada. Sistema multiplataforma para talleres.">
    <meta property="og:image" content="<?php echo $thumbnail_image; ?>">
    <meta property="og:image:secure_url" content="<?php echo $thumbnail_image; ?>">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Sistema #1 para talleres mecánicos - Taller Alpha">
    <meta property="og:site_name" content="Taller Alpha">
    <meta property="og:locale" content="es_CR">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:url" content="<?php echo $base_url; ?>">
    <meta name="twitter:title" content="Registro de Licencia Taller Alpha | ERP para Talleres Automotriz, Motos y Enderezado">
    <meta name="twitter:description" content="Registro Taller Alpha: ERP con facturación 4.4, inventario, WhatsApp, tienda online y contabilidad. Sistema multiplataforma para talleres.">
    <meta name="twitter:image" content="<?php echo $thumbnail_image; ?>">
    <meta name="twitter:image:alt" content="Sistema #1 para talleres mecánicos - Taller Alpha">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Registro de Licencia Taller Alpha",
            "description": "Página de registro y activación de licencia para Taller Alpha - Sistema ERP completo para talleres",
            "url": "https://talleralpha.com/register",
            "mainEntity": {
                "@type": "SoftwareApplication",
                "name": "Taller Alpha",
                "applicationCategory": "BusinessApplication",
                "operatingSystem": "Windows, macOS, Linux, Android, iOS, Web",
                "description": "Sistema ERP todo-en-uno para talleres automotrices, de motos, enderezado y pintura con tienda online integrada",
                "featureList": [
                    "Órdenes de trabajo",
                    "Facturación electrónica 4.4",
                    "Control de inventario",
                    "Recordatorios automáticos por WhatsApp",
                    "Contabilidad integrada",
                    "Tienda online para venta de repuestos",
                    "Sistema multiplataforma",
                    "Gestión de clientes y vehículos",
                    "Recepción de vehículos"
                ],
                "provider": {
                    "@type": "Organization",
                    "name": "DesignSoft CR",
                    "url": "https://talleralpha.com"
                }
            },
            "hasPart": [{
                "@type": "FAQPage",
                "name": "Preguntas frecuentes sobre Taller Alpha"
            }]
        }
    </script>
    <link rel="shortcut icon" href="public/images/logo-ta-cromo-trans.png">
    <link rel="icon" type="image/png" href="public/images/logo-ta-cromo-trans.png">
    <link rel="stylesheet" href="<?php echo ('public/css/bootstrap.min.css') ?> " />
    <link rel="stylesheet" href="<?php echo ('public/css/font-awesome.min.css') ?>" />
    <link rel="stylesheet" href="<?php echo ('public/plugins/intlTelInput/css/intlTelInput.css') ?>" />
    <link rel="stylesheet" href="<?php echo ('public/plugins/chosen/chosen.css') ?>" />
    <link rel="stylesheet" href="<?php echo ('public/css/styles.css') ?>" />
    <!-- Smartsupp Live Chat script -->
    <script type="text/javascript" defer>
        var _smartsupp = _smartsupp || {};
        _smartsupp.key = 'a24d6b90e42ed13f2d23373c250a68ee43480e92';
        window.smartsupp || (function(d) {
            var s, c, o = smartsupp = function() {
                o._.push(arguments)
            };
            o._ = [];
            s = d.getElementsByTagName('script')[0];
            c = d.createElement('script');
            c.type = 'text/javascript';
            c.charset = 'utf-8';
            c.async = true;
            c.src = 'https://www.smartsuppchat.com/loader.js?';
            s.parentNode.insertBefore(c, s);
        })(document);
    </script>
    <!-- global tag, en todas las páginas -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-EERJ9SCSTB"></script>
    <script>
        window.dataLayer = window.dataLayer || [];

        function gtag() {
            dataLayer.push(arguments);
        }
        gtag('js', new Date());

        gtag('config', 'G-EERJ9SCSTB'); // GA4
        gtag('config', 'AW-17761846942'); // Google Ads
    </script>

    <!-- SOLO conversión si viene con paid=1 -->
    <script>
        const params = new URLSearchParams(window.location.search);
        if (params.get('paid') === '1') {
            gtag('event', 'conversion', {
                'send_to': 'AW-17761846942/C6UHCPXw2cobEJ6NwZVC',
                'transaction_id': ''
            });
        }
    </script>
    <style>
        .info-success {
            position: absolute;
            right: 0;
            z-index: 10;
            margin-top: 10px;
            margin-right: 10px;
            color: green;
        }

        .info-error {
            position: absolute;
            right: 0;
            z-index: 10;
            margin-top: 10px;
            margin-right: 10px;
            color: red;
        }

        .btn-next {
            background-color: #00A65A;
            border-color: #007942;
        }

        .disabled {
            background: #f0f0f0;
        }

        .div-active {
            background: #d7d7d7;
            ;
        }

        .btn-next:hover {
            background-color: #068048;
            border-color: #007942;
        }

        .no-padding {
            padding: 0 !important;
            ;
        }

        .no-margin {
            margin: 0 !important;
            ;
        }

        .input-group-addon {
            margin-top: 0px;
            margin-right: 4px;
            font-size: 25px;
        }

        .iti--allow-dropdown {
            width: 100% !important;
        }

        .main-btn.main-btn-2:hover {
            background-color: <?php echo $application_color ?> !important;
            border-color: <?php echo $application_color ?> !important;
            color: #fff;
        }

        .feature-item .icon {
            background: <?php echo $application_color ?> !important;
        }

        .section-title span {
            color: <?php echo $application_color ?> !important;
            font-size: 20px;
        }

        .back-to-top {
            background-color: <?php echo $application_color ?> !important;
        }

        .video-area .video-item .video-content a {
            background: <?php echo $application_color ?> !important;
            color: #fff;
        }

        .header-nav {
            /*background: { {$data['color_aplication'] ?> !important;*/
            background: #000 !important;
        }

        .phone_number_format {
            padding-left: 95px !important;
        }

        .semi-circulo {
            width: 100%;
            height: auto;
            border: 2px solid<?php echo $application_color ?>;
            background: <?php echo $application_color ?>;
            -moz-border-radius: 12px 100px 0 0;
            -webkit-border-radius: 0px 100px 0 0;
            border-radius: 0px 0px 200px 200px;
            padding-bottom: 100px;
            padding-top: 150px;
        }

        .btn-plan-active {
            color: #fff;
            background-color: #007bff;
            border-color: #007bff;
        }
    </style>
</head>

<body>
    <header id="alpha-header" class="alpha-header">
        <nav class="alpha-nav-container">
            <div class="alpha-nav-left">
                <button id="alpha-hamburger-btn" class="alpha-hamburger-btn" aria-label="Abrir menú">
                    <span class="hamburger-bar"></span>
                    <span class="hamburger-bar"></span>
                    <span class="hamburger-bar"></span>
                </button>
                <a href="#home" class="alpha-logo-link page-scroll">
                    <img src="public/images/logo-ta-cromo-trans-completo.webp" alt="Taller Alpha Logo" class="alpha-logo">
                </a>
            </div>


            <div class="alpha-nav-actions">
                <a href="https://wa.me/50664387319?text=Hola%2C%20vengo%20de%20Creacion%20de%20licencia%20y%20necesito%20ayuda%20con%20el%20registro" target="_blank" rel="noopener noreferrer" class="alpha-contact-btn">
                    <i class="fab fa-whatsapp"></i> <span>Contactar</span>
                </a>
            </div>
        </nav>
    </header>
    <div class="alpha-mobile-menu" id="alpha-mobile-menu">
        <ul class="alpha-mobile-menu-list">
            <li><a href="#home" class="alpha-mobile-nav-link page-scroll"><i class="fas fa-home"></i>Inicio</a></li>
            <li><a href="https://wa.me/50664387319?text=Hola%2C%20vengo%20de%20Creacion%20de%20licencia%20y%20necesito%20ayuda%20con%20el%20registro" target="_blank" rel="noopener noreferrer" class="alpha-mobile-nav-link"><i class="fab fa-whatsapp"></i>Contactar</a></li>
        </ul>
    </div>
    <section id="register-form-section">
        <img src="public/images/Banner-Register-License-TallerAlpha.webp" alt="Fondo de registro" class="section-bg-image">
        <div class="section-overlay"></div>
        <div class="main-content-wrapper">
            <div class="form-container">
                <div class="form-header">
                    <img src="public/images/logo-ta-cromo-trans.png" alt="Logo Taller Alpha" class="form-header-logo">
                    <div class="form-header-text">
                        <h3 class="form-title">Registro Licencia Taller Alpha</h3>
                        <p class="form-subtitle">Bienvenido, regístrate para mejorar tu&nbsp;<span id="dynamic-workshop-type">Taller Automotriz</span></p>
                    </div>
                </div>

                <div class="progress-rail animate-shimmer">
                    <div class="progress-bar animate-shimmer"></div>
                </div>

                <div class="stepper-wrapper">
                    <div class="stepper-progress-bar">
                        <div class="stepper-progress"></div>
                    </div>
                    <ul class="stepper-list">
                        <li class="stepper-item" data-step="1">
                            <div class="stepper-icon"><i class="fas fa-tools"></i></div>
                            <div class="stepper-label">
                                <h4>Negocio</h4>
                                <p>Datos de tu empresa</p>
                            </div>
                        </li>
                        <li class="stepper-item" data-step="2">
                            <div class="stepper-icon"><i class="fas fa-globe-americas"></i></div>
                            <div class="stepper-label">
                                <h4>País</h4>
                                <p>Información de tu país</p>
                            </div>
                        </li>
                        <li class="stepper-item" data-step="3">
                            <div class="stepper-icon"><i class="fas fa-user-tie"></i></div>
                            <div class="stepper-label">
                                <h4>Usuario</h4>
                                <p>Información del administrador</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <form novalidate>
                    <input type="hidden" name="_token" id="_token" value="">
                    <div class="form-step" id="step-1">
                        <input id="product_designsoft_id" style="display: none;" value="<?php echo Constante::PRODUCT_ID ?>">
                        <input id="company_type_id" style="display: none;" value="<?php echo isset($company_type_id) ? $company_type_id : 4 ?>">
                        <input id="user_presale_token" style="display: none;">
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="company_name">Empresa</label>
                                <div class="input-with-icon">
                                    <i class="fas fa-building"></i>
                                    <input id="company_name" name="company_name" type="text" placeholder="Nombre del negocio/PYMES" onchange="validate_company_info()" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="short_name">Nombre comercial</label>
                                <div class="input-with-icon">
                                    <i class="fas fa-tag"></i>
                                    <input id="short_name" name="short_name" type="text" placeholder="Nombre Comercial" onchange="validate_company_info()" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="company_email">Correo del negocio</label>
                                <div class="input-with-icon">
                                    <i class="fas fa-at"></i>
                                    <input id="company_email" name="company_email" type="text" placeholder="correo@correo.com" onchange="validate_company_info()" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="identification_type">Tipo de identificación <i class="fas fa-question-circle help-icon" data-tooltip-text="Nacionales: elijan su tipo de ID. Extranjeros: seleccionen 'Cédula Física' e ingresen su ID/pasaporte."></i></label>
                                <select id="identification_type" name="identification_type" onchange="validate_company_info()">
                                    <?php if (isset($default_data->identification_type)) { ?>
                                        <?php foreach ($default_data->identification_type as $com_it) { ?>
                                            <option value="<?php echo $com_it->id ?>"><?php echo $com_it->name ?></option>
                                        <?php } ?>
                                    <?php } else { ?>
                                        <option value="1">Cédula física</option>
                                    <?php } ?>
                                    <option value="__id_alias">ID</option>
                                    <option value="__other_alias">Otros</option>
                                </select>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="identification">Número de identificación</label>
                                <div class="input-with-icon">
                                    <i class="fas fa-id-card"></i>
                                    <input id="identification" name="identification" type="text" placeholder="101110111" onchange="validate_company_info()" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="company_phone">Teléfono</label>
                                <div class="input-with-icon" id="company_phone_content">
                                    <i hidden="hidden" class="fas fa-phone-alt"></i>
                                    <input id="company_phone" name="company_phone" type="tel" placeholder="2222-2222" onchange="validate_company_info()" class="phone_number_format" inputmode="numeric" pattern="[0-9]*" autocomplete="tel" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="address">Dirección</label>
                                <div class="input-with-icon">
                                    <i class="fas fa-map-marker-alt"></i>
                                    <input id="address" name="address" type="text" placeholder="Ubicación de la compañía" onchange="validate_company_info()" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="printer_type">Tipo de impresión <i class="fas fa-question-circle help-icon" data-tooltip-text="Elija el formato para sus facturas: 'Punto de venta' para tiquetes o 'A4' para hojas estándar."></i></label>
                                <select id="printer_type" name="printer_type">
                                    <option value="1" selected>Punto de venta</option>
                                    <option value="2">A4</option>
                                </select>
                            </div>
                            <div class="form-group full-width">
                                <div class="terms-row">
                                    <label class="terms-checkbox" for="accept_terms">
                                        <input id="accept_terms" name="accept_terms" type="checkbox" checked="checked" class="terms-checkbox-input" />
                                        <span class="terms-checkbox-box" aria-hidden="true"></span>
                                    </label>
                                    <a class="terms-link" href="https://talleralpha.com/terminos-y-condiciones/" target="_blank" rel="noopener noreferrer">Acepto los términos y condiciones</a>
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                        </div>
                        <div class="form-actions">
                            <div class="step-info"></div>
                            <div class="action-buttons">
                                <button type="button" id="activate-step-2" class="btn-next">Continuar <i class="fas fa-arrow-right"></i></button>
                            </div>
                        </div>
                    </div>
                    <div class="form-step" id="step-2">
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="country_id">País<i class="fas fa-flag"></i></label>
                                <select id="country_id" name="country_id" onchange="showCurrencyDefault()">
                                    <?php if (isset($default_data->country_list)) {
                                        foreach ($default_data->country_list as $cou) { ?>
                                            <option code_iso="<?php echo $cou->ISO_code_alfa_2 ?>" currency_symbol="<?php echo $cou->currency_symbol ?>" country_name=" <?php echo $cou->name ?>" value="<?php echo $cou->id ?>"> <?php echo $cou->name ?></option>
                                        <?php }
                                    } else { ?>
                                        <option value="47">Costa Rica</option>
                                    <?php } ?>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="currency_id">Moneda<i class="fas fa-money-bill-wave"></i></label>
                                <select id="currency_id" name="currency_id">
                                    <?php if (isset($default_data->currency_list)) {
                                        foreach ($default_data->currency_list as $cou) { ?>
                                            <option value="<?php echo $cou->id ?>"><?php echo $cou->symbol . '-' . $cou->name ?></option>
                                        <?php }
                                    } else { ?>
                                        <option value="47">Colon</option>
                                    <?php } ?>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="time_zone_id">Zona horaria<i class="fas fa-calendar-alt"></i></label>
                                <select id="time_zone_id" name="time_zone_id">
                                    <?php if (isset($default_data->timezone_list) && !empty($default_data->timezone_list)) {
                                        foreach ($default_data->timezone_list as $tz) { ?>
                                            <option value="<?php echo $tz->id ?>" data-name="<?php echo $tz->name ?>"><?php echo $tz->display_name ?></option>
                                        <?php }
                                    } else { ?>
                                        <option value="1">America/Costa-Rica</option>
                                    <?php } ?>
                                </select>
                            </div>
                            <div class="form-group" aria-hidden="true">
                                <label style="visibility: hidden;">Campo Oculto</label>
                                <div class="input-with-icon">
                                    <input type="text" style="visibility: hidden;" tabindex="-1" />
                                </div>
                            </div>
                        </div>
                        <div class="form-actions">
                            <div class="step-info"></div>
                            <div class="action-buttons">
                                <button type="button" class="btn-prev" data-target="1"><i class="fas fa-arrow-left"></i> Volver</button>
                                <button type="button" id="activate-step-3" class="btn-next">Continuar <i class="fas fa-arrow-right"></i></button>
                            </div>
                        </div>
                    </div>
                    <div class="form-step" id="step-3">
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="user_name">Nombre y apellidos</label>
                                <div class="input-with-icon">
                                    <i class="fas fa-user"></i>
                                    <input id="user_name" name="user_name" type="text" placeholder="Nombre del usuario" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="user_identification_type">Tipo de identificación</label>
                                <select id="user_identification_type" name="user_identification_type">
                                    <?php if (isset($default_data->identification_type)) { ?>
                                        <?php foreach ($default_data->identification_type as $us_it) { ?>
                                            <option value="<?php echo $us_it->id ?>"><?php echo $us_it->name ?></option>
                                        <?php } ?>
                                    <?php } else { ?>
                                        <option value="1">Cédula física</option>
                                    <?php } ?>
                                    <option value="__id_alias">ID</option>
                                    <option value="__other_alias">Otros</option>
                                </select>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="user_identification">Identificación</label>
                                <div class="input-with-icon">
                                    <i class="fas fa-id-card-alt"></i>
                                    <input id="user_identification" name="user_identification" type="text" placeholder="112340567" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="user_email">Correo</label>
                                <div class="input-with-icon">
                                    <i class="fas fa-envelope"></i>
                                    <input id="user_email" name="user_email" type="text" placeholder="correo@correo.com" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="user_phone">Teléfono</label>
                                <div class="input-with-icon" id="user_phone_content">
                                    <i hidden="hidden" class="fas fa-mobile-alt"></i>
                                    <input id="user_phone" name="user_phone" type="tel" placeholder="8888-8888" class="phone_number_format" inputmode="numeric" pattern="[0-9]*" autocomplete="tel" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="password">Contraseña</label>
                                <div class="input-with-icon">
                                    <i class="fas fa-lock"></i>
                                    <input id="password" name="password" type="password" class="has-password-toggle" placeholder="************" autocomplete="new-password" />
                                    <button type="button" class="toggle-password" aria-label="Mostrar u ocultar contraseña" aria-pressed="false">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group">
                                <label for="whatsapp">WhatsApp</label>
                                <div class="input-with-icon" id="user_whatsapp_phone_content">
                                    <i hidden="hidden" class="fab fa-whatsapp"></i>
                                    <input id="amount_payment" value="45" style="display:none;">
                                    <input id="whatsapp" name="whatsapp" type="tel" placeholder="6060-6060" class="phone_number_format" inputmode="numeric" pattern="[0-9]*" autocomplete="tel" />
                                </div>
                                <small class="field-error" aria-live="polite"></small>
                            </div>
                            <div class="form-group form-help-sales">
                                <div class="sales-help-card">
                                    <div class="sales-help-copy">
                                        <span>¿Tienes dudas?</span>
                                        <p>En caso de cualquier duda, contacta a Taller Alpha.</p>
                                    </div>
                                    <a href="https://wa.me/50663376336?text=Hola%2C%20vengo%20desde%20Taller%20Alpha%20y%20necesito%20ayuda%20con%20el%20registro%20de%20mi%20licencia"
                                        class="sales-help-button"
                                        target="_blank"
                                        rel="noopener noreferrer">
                                        <i class="fab fa-whatsapp"></i> Contactar a Ventas
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div class="form-actions">
                            <div class="step-info"></div>
                            <div class="action-buttons">
                                <button type="button" class="btn-prev" data-target="2"><i class="fas fa-arrow-left"></i> Volver</button>
                                <button type="button" id="activate-step-4" class="btn-next">Enviar solicitud <i class="fas fa-paper-plane"></i></button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            <div class="contact-section">
                <p>¿Necesitas ayuda con tu registro? Nuestro equipo de Soporte puede orientarte.</p>
                <a href="https://wa.me/50683041303?text=Hola%2C%20vengo%20desde%20Taller%20Alpha.%20Ya%20envi%C3%A9%20mi%20solicitud%20de%20registro%20de%20licencia%20y%20necesito%20soporte%20para%20validar%20mi%20cuenta." class="btn-whatsapp" target="_blank">
                    <i class="fab fa-whatsapp"></i> Contactar a Soporte
                </a>
            </div>
        </div>
    </section>
    <section class="ta-logos-section" aria-labelledby="ta-logos-title">
        <div class="ta-logos-top-glow"></div>
        <div class="ta-logos-particles-bg"></div>
        <div class="ta-logos-diagonal-band" aria-hidden="true"></div>

        <div class="ta-logos-container">
            <div class="ta-logos-header">
                <h2 id="ta-logos-title" class="ta-logos-title">
                    La tecnología detrás de los <span class="ta-logos-highlight">Talleres exitosos</span>
                </h2>
                <p class="ta-logos-subtitle">
                    El software automotriz preferido por los líderes en Costa Rica y Latinoamérica.
                </p>
            </div>

            <div class="ta-logos-divider"></div>

            <div class="ta-logos-single-img">
                <img src="public/images/TallerAlpha-Logos.png" alt="Marcas que confían en Taller Alpha" loading="lazy">
            </div>

            <div class="ta-metrics-grid">
                <div class="ta-metric-card">
                    <span class="ta-metric-val">Latinoamérica</span>
                    <span class="ta-metric-text">presencia regional</span>
                </div>

                <span class="ta-metric-pipe">|</span>

                <div class="ta-metric-card">
                    <span class="ta-metric-val">+5k Talleres</span>
                    <span class="ta-metric-text">automatizando procesos</span>
                </div>

                <span class="ta-metric-pipe">|</span>

                <div class="ta-metric-card">
                    <span class="ta-metric-val">+1.5M Vehículos</span>
                    <span class="ta-metric-text">reparados y entregados</span>
                </div>

                <span class="ta-metric-pipe">|</span>

                <div class="ta-metric-card">
                    <span class="ta-metric-val">+250k Órdenes</span>
                    <span class="ta-metric-text">creadas al año</span>
                </div>
            </div>

        </div>
    </section>
    <section class="faq-section">
        <div id="particles-faq"></div>
        <div class="faq-container">
            <div class="faq-header">
                <p class="subtitle">Resolviendo Dudas</p>
                <h2 class="title">Preguntas <span class="highlight">Frecuentes</span></h2>
            </div>

            <div class="faq-accordion">
                <div class="faq-item">
                    <button class="faq-question">
                        <span>¿Cómo funciona la recepción vehicular digital?</span>
                        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4V20M4 12H20" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div class="faq-answer">
                        <p>Registra datos del vehículo, servicios necesarios y toma fotos en segundos. Todo queda documentado digitalmente y se genera una orden de trabajo profesional al instante.</p>
                        <div class="video-thumbnail" data-video-id="TKG5UgXsEyA">
                            <img src="https://img.youtube.com/vi/TKG5UgXsEyA/maxresdefault.jpg" alt="Video de Recepción Vehicular">
                            <div class="play-button">
                                <svg viewBox="0 0 68 48" width="68" height="48">
                                    <path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="#f00"></path>
                                    <path d="M 45,24 27,14 27,34" fill="#fff"></path>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="faq-item">
                    <button class="faq-question">
                        <span>¿Mis clientes pueden ver el progreso de su vehículo?</span>
                        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4V20M4 12H20" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div class="faq-answer">
                        <p>Sí. Enviamos la orden por WhatsApp o email y el cliente puede ver en tiempo real el estado de la reparación, fotos del proceso, repuestos utilizados y costos.</p>
                        <div class="video-thumbnail" data-video-id="JyTj5xuI-EE">
                            <img src="https://img.youtube.com/vi/JyTj5xuI-EE/maxresdefault.jpg" alt="Video de Seguimiento Online">
                            <div class="play-button">
                                <svg viewBox="0 0 68 48" width="68" height="48">
                                    <path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="#f00"></path>
                                    <path d="M 45,24 27,14 27,34" fill="#fff"></path>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="faq-item">
                    <button class="faq-question">
                        <span>¿Está actualizado con la Facturación Electrónica 4.4?</span>
                        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4V20M4 12H20" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div class="faq-answer">
                        <p>Completamente. Cumplimos con la versión 4.4 exigida por Hacienda, incluyendo nuevos métodos de pago, SINPE Móvil y el Recibo Electrónico de Pago.</p>
                        <div class="video-thumbnail" data-video-id="jw1B4F9KKCk">
                            <img src="https://img.youtube.com/vi/jw1B4F9KKCk/maxresdefault.jpg" alt="Video de Facturación 4.4">
                            <div class="play-button">
                                <svg viewBox="0 0 68 48" width="68" height="48">
                                    <path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="#f00"></path>
                                    <path d="M 45,24 27,14 27,34" fill="#fff"></path>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="faq-item">
                    <button class="faq-question">
                        <span>¿Cómo controlo el flujo de trabajo del taller?</span>
                        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4V20M4 12H20" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div class="faq-answer">
                        <p>Con el Tablero Kanban visualizas cada vehículo desde Recepción hasta Entregado. Arrastra y suelta órdenes entre etapas con alertas de tiempo configurables por columna.</p>
                        <div class="video-thumbnail" data-video-id="2iwhKBx0dog">
                            <img src="https://img.youtube.com/vi/2iwhKBx0dog/maxresdefault.jpg" alt="Video de Tablero Kanban">
                            <div class="play-button">
                                <svg viewBox="0 0 68 48" width="68" height="48">
                                    <path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="#f00"></path>
                                    <path d="M 45,24 27,14 27,34" fill="#fff"></path>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="faq-item">
                    <button class="faq-question">
                        <span>¿Puedo medir el rendimiento de cada mecánico?</span>
                        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4V20M4 12H20" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div class="faq-answer">
                        <p>Sí. Genera reportes detallados por mecánico con órdenes completadas, horas facturadas y rentabilidad individual para optimizar la productividad.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <div class="video-modal" id="video-modal">
        <button class="video-modal-close" id="video-modal-close">&times;</button>
        <div class="video-modal-content">
            <iframe id="video-modal-iframe" src="" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
    </div>
    <footer class="alpha-footer">
        <div class="alpha-footer-container">
            <div class="footer-column-main">
                <img src="public/images/logo-ta-cromo-trans-completo.webp" alt="Taller Alpha Logo" class="footer-logo">
                <p class="footer-description">La solución completa para la gestión inteligente de tu taller automotriz.</p>
                <div class="footer-social-links">
                    <a href="#" aria-label="Facebook"><i class="fab fa-facebook-square"></i></a>
                    <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                    <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                </div>
            </div>
            <div class="footer-column-links">
                <h3 class="footer-title">Contacto</h3>
                <ul class="footer-list">
                    <li><i class="fas fa-envelope icon"></i><a href="mailto:info@designsoftcr.com">info@designsoftcr.com</a></li>
                    <li><i class="fas fa-envelope-open-text icon"></i><a href="mailto:ventas@designsoftcr.com">ventas@designsoftcr.com</a></li>
                    <li><i class="fas fa-phone icon"></i><a href="tel:+50627641212">+506 2764 1212</a></li>
                    <li><i class="fab fa-whatsapp icon"></i><a href="https://wa.me/50683041303" target="_blank" rel="noopener noreferrer">+506 8304 1303</a></li>
                </ul>
            </div>
            <div class="footer-column-links">
                <h3 class="footer-title">Beneficios</h3>
                <ul class="footer-list">
                    <li><i class="fas fa-check-circle icon"></i><span>Fácil configuración</span></li>
                    <li><i class="fas fa-shield-alt icon"></i><span>Certificado SSL</span></li>
                    <li><i class="fas fa-headset icon"></i><span>Soporte 24/7</span></li>
                </ul>
            </div>
            <div class="footer-column-links">
                <h3 class="footer-title">Integración</h3>
                <ul class="footer-list">
                    <li><i class="fas fa-credit-card icon"></i><span>Botón de pago BAC</span></li>
                    <li><i class="fab fa-paypal icon"></i><span>PayPal</span></li>
                    <li><i class="fas fa-utensils icon"></i><span>Global Food</span></li>
                </ul>
            </div>
        </div>
        <div class="alpha-footer-bottom">
            <p>© Copyrights 2025 por <a href="https://www.designsoftcr.com" target="_blank" rel="noopener noreferrer">designsoftcr.com</a></p>
            <a href="https://talleralpha.com/terminos-y-condiciones/" target="_blank" rel="noopener noreferrer">Términos y condiciones</a>
        </div>
    </footer>
    <a href="#" id="alpha-back-to-top" class="alpha-back-to-top" aria-label="Volver arriba">
        <i class="fas fa-arrow-up"></i>
    </a>
    <script src="<?php echo ('public/js/vendor/modernizr-3.6.0.min.js') ?> "></script>
    <script src="<?php echo ('public/js/vendor/jquery-3.5.0.js') ?> "></script>
    <script src="<?php echo ('public/js/bootstrap.min.js') ?> "></script>
    <script src="<?php echo ('public/js/presale_register.js') ?>" type="text/javascript"></script>
    <script src="https://unpkg.com/sweetalert/dist/sweetalert.min.js"></script>
    <script src="<?php echo ('public/plugins/tooltip/js/jquery.tooltip.js') ?>" type="text/javascript"></script>
    <script src="<?php echo ('public/plugins/intlTelInput/js/intlTelInput.js') ?>" type="text/javascript"></script>
    <script src="<?php echo ('public/js/admin_presale_phone.js') ?>" type="text/javascript"></script>
    <script src="<?php echo ('public/plugins/chosen/chosen.jquery.js') ?>" type="text/javascript"></script>
    <script>
        $(function() {
            setTimeout(function() {
                $('#a_register').click()
            }, 500);
        })
        var country_code_company = "<?php echo (isset($country_code)) ? $country_code : 'CR' ?>";
        var utilsScriptCompany = "<?php echo ('public/plugins/intlTelInput/js/utils.js')  ?>";

        $(".tooltip-help").each(function(indice, elemento) {
            $(elemento).tooltip();
        });

        $("select").chosen({
            placeholder_text_single: 'Seleccionar opción'
        });
    </script>
    <script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js"></script>
    <script src="<?php echo ('public/js/script.js') ?>" type="text/javascript"></script>
</body>

</html>
