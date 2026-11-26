<?php

$RegisterController = new RegisterController();

if (isset($_POST['option'])) {
    switch ($_POST['option']) {
        case 'get_country_presale':
            echo $RegisterController->get_country_presale($_POST['latitude'], $_POST['longitude']);
            return 1;;
        case 'send_presale':
            echo $RegisterController->send_presale($_POST['data']);
            return 1;;
        case 'validate_token':
            echo $RegisterController->validate_token($_POST['token']);
            return 1;;
        case 'send_registration_confirmation_email':
            echo $RegisterController->send_registration_confirmation_email($_POST['data']);
            return 1;;
        case 'get_plan_list':
            echo $RegisterController->get_plan_list($_POST['country_id'], $_POST['app_id']);
            return 1;;

        case 'generate_user_token':
            echo $RegisterController->generate_user_token($_POST['whatsapp_phone'] , $_POST['amount_payment']);
            return 1;;


    }
}

class RegisterController
{


    public static function get_data($product_id)
{
    // --- Datos Fijos y Exclusivos para Taller Alpha ---
    $product_name = "Taller Alpha";
    $product_logo_image = "talleralpha.png";
    $title_header = 'El mejor sistema para administrar tu TALLER!';
    $download_app_playstore = 'https://play.google.com/store/apps/details?id=com.designsoftcr.talleralpha&hl=es_CR';
    $download_app_store = '';
    $video_product = 'https://www.youtube.com/watch?v=SWJ8yfg8zkQ';
    $product_demo = 'http://demo.talleralpha.com';
    $color_aplication = '#0061AC';
    $cover_video_product = 'talleralpha-cover-video.jpg';
    $defualt_product_image = 'talleralpha-main-product-image.png';
    $product_image_mobile = [
        'talleralpha-mobile-img-1.png', 'talleralpha-mobile-img-2.png', 'talleralpha-mobile-img-3.png', 'talleralpha-mobile-img-4.png', 'talleralpha-mobile-img-5.png'
    ];
    // --- Fin de Datos Fijos ---

    $ip = $_SERVER['REMOTE_ADDR'];
    $country_code = 'CR';
    if (is_string($ip) && strlen(trim($ip)) > 0) {
        $details = self::curl_get_file_contents("https://ip-api.io/json/{$ip}");
        if (isset($details->country_code)) {
            $country_code = $details->country_code;
        }
    }

    return [
        "product_name" => $product_name,
        "product_icon" => $product_logo_image,
        "title_header" => $title_header,
        "download_app_playstore" => $download_app_playstore,
        "download_app_store" => $download_app_store,
        "product_demo" => $product_demo,
        "color_aplication" => $color_aplication,
        "video_product" => $video_product,
        "cover_video_product" => $cover_video_product,
        "defualt_product_image" => $defualt_product_image,
        "product_image_mobile" => $product_image_mobile,
        'default_data' => self::get_default_data(),
        'country_code' => $country_code
    ];
}


    public static function curl_get_file_contents($url)
    {
        $c = curl_init();
        curl_setopt($c, CURLOPT_RETURNTRANSFER, 1);
        curl_setopt($c, CURLOPT_FOLLOWLOCATION, 1);
        curl_setopt($c, CURLOPT_URL, $url);
        $contents = curl_exec($c);

        $status = curl_getinfo($c, CURLINFO_HTTP_CODE);

        curl_close($c);

        return ((((int)$status >= 200) && ((int)$status <= 202)) ? json_decode($contents) : json_decode('{}'));
    }


    public function send_presale($data)
    {


        $url = "https://www.posfacturar.com/designsoft_app/public/presales/add_presale";
        $cURLConnection = curl_init($url);
        curl_setopt($cURLConnection, CURLOPT_POST, 1);
        curl_setopt($cURLConnection, CURLOPT_POSTFIELDS, json_encode($data));
        curl_setopt($cURLConnection, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        $apiResponse = curl_exec($cURLConnection);
        curl_close($cURLConnection);
        return $apiResponse;
    }

    public static function get_currency()
    {
        return DB::select('call get_currency()');
    }

    public static function get_time_zone()
    {
        return DB::select('call get_time_zone()');
    }


    public static function get_default_data()
{
    $url = "https://posfacturar.com/designsoft_app/public/presales/get_default_data";
    $cURLConnection = curl_init($url);
    curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
    curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
    $apiResponse = curl_exec($cURLConnection);
    curl_close($cURLConnection);
    $data = json_decode($apiResponse);

    if (isset($data->timezone_list) && is_array($data->timezone_list)) {
        $formatted_timezones = [];
        foreach ($data->timezone_list as $tz) {
            try {
                $timezone = new DateTimeZone($tz->name);
                $now = new DateTime('now', $timezone);
                $offset = $now->getOffset();
                $offset_prefix = $offset < 0 ? '-' : '+';
                $offset_formatted = gmdate('H:i', abs($offset));

                $tz->display_name = "(UTC {$offset_prefix}{$offset_formatted}) " . str_replace('_', ' ', $tz->name);
                $tz->offset = $offset;
                $formatted_timezones[] = $tz;
            } catch (Exception $e) {
            }
        }

        usort($formatted_timezones, function ($a, $b) {
            return $a->offset - $b->offset;
        });

        $data->timezone_list = $formatted_timezones;
    }

    return $data;
}

    public static function generate_user_token($whatsapp_phone, $amount_payment)
    {
        $url = "https://www.posfacturar.com/designsoft_app/public/admin_licence/generate_sale_new_user_token";
        $params = ['whatsapp_phone' => $whatsapp_phone, 'total_payment' => $amount_payment];
        $cURLConnection = curl_init($url);
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_POSTFIELDS, http_build_query($params));

        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        $apiResponse = curl_exec($cURLConnection);
        curl_close($cURLConnection);
        return $apiResponse;
    }

    public static function get_plan_list($country, $app)
    {
        $url = "https://www.posfacturar.com/designsoft_app/public/api/v2/plan/getPlanes";
        $params = ['country_code' => $country, 'slug' => $app];
        $cURLConnection = curl_init($url);
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_POSTFIELDS, http_build_query($params));

        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        $apiResponse = curl_exec($cURLConnection);
        curl_close($cURLConnection);
        return $apiResponse;
    }


    public static function validate_token($token)
    {
        $url = "https://posfacturar.com/designsoft_app/public/presales/validate_token?token=" . $token;

        $cURLConnection = curl_init($url);
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        $apiResponse = curl_exec($cURLConnection);
        curl_close($cURLConnection);
        return json_decode($apiResponse);
    }

    public static function send_registration_confirmation_email($data)
    {
        if (!is_array($data)) {
            return 0;
        }

        $customerName = trim((string)(isset($data['user_name']) ? $data['user_name'] : (isset($data['company_name']) ? $data['company_name'] : 'Cliente')));
        $customerEmail = trim((string)(isset($data['user_email']) ? $data['user_email'] : (isset($data['company_email']) ? $data['company_email'] : '')));
        $customerPhone = trim((string)(isset($data['whatsapp']) ? $data['whatsapp'] : (isset($data['user_phone']) ? $data['user_phone'] : '')));
        $companyName = trim((string)(isset($data['company_name']) ? $data['company_name'] : 'tu taller'));

        if ($customerEmail === '') {
            error_log('RegisterController send_registration_confirmation_email skipped: missing email.');
            return 0;
        }

        $supportPhoneRaw = '50663376336';
        $supportWhatsAppUrl = 'https://wa.me/' . preg_replace('/\D+/', '', $supportPhoneRaw) . '?text=' .
            rawurlencode('Hola, completé mi registro en Taller Alpha y necesito ayuda de cobros para validar la creación de mi cuenta.');

        $subject = 'Registro completado en Taller Alpha';
        $htmlTemplate = self::build_registration_confirmation_email_html(
            $customerName,
            $companyName,
            $customerEmail,
            $supportWhatsAppUrl
        );

        return self::send_generic_email($customerName, $customerEmail, $customerPhone, $subject, $htmlTemplate) ? 1 : 0;
    }

    private static function send_generic_email($name, $email, $phone, $subject, $htmlTemplate)
    {
        $url = "https://www.posfacturar.com/designsoft_app/public/sales/sendGenericEmail";
        $params = array(
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'subject' => $subject,
            'html_template' => $htmlTemplate
        );

        $cURLConnection = curl_init($url);
        curl_setopt($cURLConnection, CURLOPT_POST, 1);
        curl_setopt($cURLConnection, CURLOPT_POSTFIELDS, http_build_query($params, '', '&', PHP_QUERY_RFC3986));
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($cURLConnection, CURLOPT_FOLLOWLOCATION, true);
        $apiResponse = curl_exec($cURLConnection);
        $httpStatus = (int) curl_getinfo($cURLConnection, CURLINFO_HTTP_CODE);
        $curlError = curl_error($cURLConnection);
        curl_close($cURLConnection);

        if ($curlError) {
            error_log('RegisterController sendGenericEmail curl error: ' . $curlError);
            return false;
        }

        if ($httpStatus < 200 || $httpStatus >= 300) {
            error_log('RegisterController sendGenericEmail unexpected status ' . $httpStatus . ': ' . substr((string)$apiResponse, 0, 500));
            return false;
        }

        return true;
    }

    private static function build_registration_confirmation_email_html($customerName, $companyName, $customerEmail, $supportWhatsAppUrl)
    {
        $safeCustomerName = self::escape_html($customerName);
        $safeCompanyName = self::escape_html($companyName);
        $safeCustomerEmail = self::escape_html($customerEmail);
        $safeSupportWhatsAppUrl = self::escape_html($supportWhatsAppUrl);
        $logoUrl = 'https://talleralpha.com/wp-content/uploads/2024/09/logo-ta-cromo-trans.png';
        $websiteUrl = 'https://talleralpha.com/';
        $videoUrl = 'https://www.youtube.com/watch?v=BpWtxFdchQk&list=PLRWZ0MKyqGrfxIxt7mQSwg9XbjKEDns14';
        $safeVideoUrl = self::escape_html($videoUrl);
        $currentYear = date('Y');

        return <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
    <meta name="color-scheme" content="light dark">
    <meta name="supported-color-schemes" content="light dark">
    <style>
        @media (prefers-color-scheme: dark) {
            .email-bg { background-color:#061126 !important; }
            .email-card { background-color:#081a3a !important;border-color:#1f3b70 !important; }
            .email-panel { background-color:#0b2147 !important;border-color:#254676 !important; }
            .email-title { color:#f8fafc !important; }
            .email-text { color:#cbd5e1 !important; }
            .email-muted { color:#94a3b8 !important; }
        }
        @media screen and (max-width:480px) {
            .email-shell { padding:18px 10px !important; }
            .email-header { padding:14px 16px !important; }
            .email-logo { width:38px !important;max-width:38px !important; }
            .email-brand { font-size:16px !important;line-height:20px !important;letter-spacing:0 !important; }
            .email-badge { font-size:11px !important;line-height:14px !important;padding:5px 8px !important; }
            .email-content { padding-left:18px !important;padding-right:18px !important; }
            .email-label { width:42% !important;padding-right:14px !important;white-space:nowrap !important; }
            .email-value { padding-left:10px !important; }
        }
    </style>
</head>
<body class="email-bg" style="margin:0;padding:0;background-color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
        Confirmación de registro Taller Alpha. Revisa los datos de tu solicitud y el contacto de ayuda para validar tu cuenta.
    </div>
    <table class="email-bg" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;background-color:#ffffff;">
        <tr>
            <td class="email-shell" align="center" style="padding:28px 14px;">
                <table class="email-card" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0;max-width:620px;background-color:#ffffff;border:1px solid #dbeafe;border-radius:20px;overflow:hidden;">
                    <tr>
                        <td class="email-header" style="padding:18px 22px;background-color:#000a25;border-bottom:1px solid #007aff;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;">
                                <tr>
                                    <td style="vertical-align:middle;">
                                        <table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                                            <tr>
                                                <td style="vertical-align:middle;padding:0 10px 0 0;">
                                                    <img class="email-logo" src="{$logoUrl}" alt="Taller Alpha" width="44" style="display:block;width:44px;max-width:44px;height:auto;border:0;outline:none;text-decoration:none;">
                                                </td>
                                                <td class="email-brand" style="vertical-align:middle;font-size:22px;line-height:26px;color:#f8fafc;font-weight:800;letter-spacing:0.2px;">
                                                    Taller Alpha
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                    <td align="right" style="vertical-align:middle;">
                                        <div class="email-badge" style="display:inline-block;padding:6px 10px;border-radius:999px;background-color:#dbeafe;color:#003b80;font-size:12px;line-height:16px;font-weight:700;">
                                            Confirmación de registro
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-content" style="padding:28px 26px 18px 26px;">
                            <h1 class="email-title" style="margin:0 0 12px 0;font-size:24px;line-height:30px;color:#0f172a;font-weight:800;">Tu registro se completó correctamente</h1>
                            <p class="email-text" style="margin:0;font-size:15px;line-height:24px;color:#475569;">
                                Ya recibimos la solicitud de registro y nuestro equipo continuará con la validación y creación de tu cuenta en el sistema.
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-content" style="padding:0 26px 10px 26px;">
                            <table class="email-panel" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0;width:100%;background-color:#ffffff;border:1px solid #dbeafe;border-radius:16px;">
                                <tr>
                                    <td style="padding:18px 18px 8px 18px;">
                                        <p class="email-title" style="margin:0 0 12px 0;font-size:15px;line-height:24px;color:#0f172a;">Hola {$safeCustomerName},</p>
                                        <p class="email-text" style="margin:0 0 14px 0;font-size:15px;line-height:24px;color:#475569;">
                                            Te confirmamos que el registro asociado a <strong>{$safeCompanyName}</strong> fue enviado correctamente.
                                            A continuación te compartimos los datos principales:
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding:0 18px 18px 18px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;">
                                            <tr>
                                                <td class="email-text email-label" style="padding:10px 16px 10px 0;border-top:1px solid #dbeafe;font-size:14px;line-height:22px;color:#475569;width:38%;white-space:nowrap;">Taller:&nbsp;&nbsp;</td>
                                                <td class="email-title email-value" style="padding:10px 0 10px 8px;border-top:1px solid #dbeafe;font-size:14px;line-height:22px;color:#0f172a;font-weight:700;">{$safeCompanyName}</td>
                                            </tr>
                                            <tr>
                                                <td class="email-text email-label" style="padding:10px 16px 10px 0;border-top:1px solid #dbeafe;font-size:14px;line-height:22px;color:#475569;width:38%;white-space:nowrap;">Correo:&nbsp;&nbsp;</td>
                                                <td class="email-title email-value" style="padding:10px 0 10px 8px;border-top:1px solid #dbeafe;font-size:14px;line-height:22px;color:#0f172a;font-weight:700;">{$safeCustomerEmail}</td>
                                            </tr>
                                            <tr>
                                                <td class="email-text email-label" style="padding:10px 16px 10px 0;border-top:1px solid #dbeafe;font-size:14px;line-height:22px;color:#475569;width:38%;white-space:nowrap;">Estado:&nbsp;&nbsp;</td>
                                                <td class="email-title email-value" style="padding:10px 0 10px 8px;border-top:1px solid #dbeafe;font-size:14px;line-height:22px;color:#0f172a;font-weight:700;">Registro completado</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-content" style="padding:12px 26px 0 26px;">
                            <table class="email-panel" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0;width:100%;background-color:#f8fbff;border:1px solid #dbeafe;border-radius:16px;">
                                <tr>
                                    <td style="padding:18px;">
                                        <div style="font-size:12px;line-height:16px;font-weight:800;letter-spacing:0.6px;text-transform:uppercase;color:#0061ac;">Conoce Taller Alpha</div>
                                        <p class="email-text" style="margin:10px 0 14px 0;font-size:15px;line-height:24px;color:#475569;">
                                            Mientras validamos la creación de tu cuenta, puedes ver una introducción de Taller Alpha para conocer mejor el sistema.
                                        </p>
                                        <a href="{$safeVideoUrl}" target="_blank" rel="noopener" style="display:inline-block;padding:12px 18px;background-color:#000a25;color:#ffffff;text-decoration:none;border-radius:999px;font-size:14px;line-height:20px;font-weight:700;">
                                            Ver video de Taller Alpha
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-content" style="padding:12px 26px 0 26px;">
                            <table class="email-panel" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0;width:100%;background-color:#f8fbff;border:1px solid #dbeafe;border-radius:16px;">
                                <tr>
                                    <td style="padding:18px;">
                                        <div style="font-size:12px;line-height:16px;font-weight:800;letter-spacing:0.6px;text-transform:uppercase;color:#0061ac;">Cobros y ayuda</div>
                                        <p class="email-text" style="margin:10px 0 8px 0;font-size:15px;line-height:24px;color:#475569;">
                                            Si tienes dudas o necesitas ayuda para validar la creación de tu cuenta, puedes comunicarte con nuestro equipo de cobros:
                                        </p>
                                        <div style="margin-top:16px;">
                                            <a href="{$safeSupportWhatsAppUrl}" target="_blank" rel="noopener" style="display:inline-block;padding:12px 18px;background-color:#16a34a;color:#ffffff;text-decoration:none;border-radius:999px;font-size:14px;line-height:20px;font-weight:700;">
                                                Contactar a Cobros
                                            </a>
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-content" style="padding:22px 26px 10px 26px;">
                            <p class="email-text" style="margin:0 0 10px 0;font-size:15px;line-height:24px;color:#475569;">Próximos pasos:</p>
                            <ul class="email-text" style="margin:0;padding-left:20px;color:#475569;">
                                <li style="margin-bottom:8px;font-size:15px;line-height:24px;">Revisaremos la información enviada en tu registro.</li>
                                <li style="margin-bottom:8px;font-size:15px;line-height:24px;">Validaremos la creación de tu cuenta en el sistema.</li>
                                <li style="font-size:15px;line-height:24px;">Si necesitas apoyo inmediato, puedes escribir al botón de cobros indicado arriba.</li>
                            </ul>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:18px 26px 24px 26px;border-top:1px solid #dbeafe;">
                            <p class="email-muted" style="margin:0;font-size:12px;line-height:20px;color:#64748b;">
                                Este es un correo transaccional generado automáticamente al completar tu registro en Taller Alpha.
                            </p>
                            <p class="email-muted" style="margin:6px 0 0 0;font-size:12px;line-height:20px;color:#64748b;">
                                <a href="{$websiteUrl}" target="_blank" rel="noopener" style="color:#0061ac;text-decoration:none;font-weight:700;">talleralpha.com</a> | &copy; {$currentYear} Taller Alpha
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
HTML;
    }

    private static function escape_html($value)
    {
        return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
    }

    public static function get_country_presale($latitude, $longitude)
    {
        $url = "http://api.geonames.org/countryCodeJSON?lat=$latitude&lng=$longitude&username=soporte";
        $cURLConnection = curl_init($url);
        //curl_setopt($cURLConnection, CURLOPT_POST, 1);
        //curl_setopt($cURLConnection, CURLOPT_POSTFIELDS, json_encode($request->all()));
        //curl_setopt( $cURLConnection, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        $apiResponse = curl_exec($cURLConnection);
        curl_close($cURLConnection);

        return $apiResponse;
    }


}

?>
