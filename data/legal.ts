import { BUSINESS_CONFIG } from '../config/business';

export interface LegalSection {
  title: string;
  content: string[];
}

export interface LegalData {
  companyName: string;
  companyAddress: string;
  companyEmail: string;
  companyPhone: string;
  cif: string;
  registroMercantil?: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export const AVISO_LEGAL: LegalData = {
  companyName: BUSINESS_CONFIG.name,
  companyAddress: BUSINESS_CONFIG.address.full,
  companyEmail: BUSINESS_CONFIG.contact.supportEmail,
  companyPhone: BUSINESS_CONFIG.contact.phone,
  cif: BUSINESS_CONFIG.cif,
  registroMercantil: BUSINESS_CONFIG.legal.registroMercantil,
  lastUpdated: BUSINESS_CONFIG.legal.lastUpdated,
  sections: [
    {
      title: "1. Datos Identificativos",
      content: [
        "En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSI-CE), se informa a los usuarios de los datos identificativos del titular de este sitio web:",
        `• Denominación social: ${BUSINESS_CONFIG.name}`,
        `• CIF: ${BUSINESS_CONFIG.cif}`,
        `• Domicilio social: ${BUSINESS_CONFIG.address.full}`,
        `• Correo electrónico: ${BUSINESS_CONFIG.contact.supportEmail}`,
        `• Teléfono: ${BUSINESS_CONFIG.contact.phone}`,
        `• Inscripción registral: ${BUSINESS_CONFIG.legal.registroMercantil}`
      ]
    },
    {
      title: "2. Objeto",
      content: [
        `El presente Aviso Legal regula el uso y utilización del sitio web, del que es titular ${BUSINESS_CONFIG.name}`,
        "La navegación por el sitio web atribuye la condición de usuario del mismo e implica la aceptación plena y sin reservas de todas y cada una de las disposiciones incluidas en este Aviso Legal.",
        "El titular del sitio web se reserva el derecho a modificar cualquier tipo de información que pudiera aparecer en el sitio web, sin que exista obligación de preavisar o poner en conocimiento de los usuarios dichas obligaciones."
      ]
    },
    {
      title: "3. Condiciones de Acceso y Uso",
      content: [
        "El acceso y uso del sitio web tiene carácter gratuito para los usuarios.",
        "El usuario se compromete a:",
        "• Hacer un uso adecuado y lícito del sitio web, conforme a la legislación aplicable, la buena fe, el orden público y las presentes condiciones.",
        "• No utilizar el sitio web con fines o efectos ilícitos, lesivos de los derechos e intereses de terceros, o que de cualquier forma puedan dañar, inutilizar, sobrecargar o deteriorar el sitio web.",
        "• No introducir, almacenar o difundir mediante el sitio web cualquier contenido que sea ilícito, difamatorio, obsceno, amenazador, xenófobo, incite a la violencia o a la discriminación.",
        "• No introducir programas, virus, macros, applets, controles ActiveX o cualquier otro dispositivo lógico o secuencia de caracteres que causen o sean susceptibles de causar cualquier tipo de alteración en los sistemas informáticos."
      ]
    },
    {
      title: "4. Propiedad Intelectual e Industrial",
      content: [
        `Todos los contenidos del sitio web, incluyendo, sin carácter limitativo, textos, fotografías, gráficos, imágenes, iconos, tecnología, software, links y demás contenidos audiovisuales o sonoros, así como su diseño gráfico y códigos fuente, son propiedad intelectual de ${BUSINESS_CONFIG.name} o de terceros, sin que puedan entenderse cedidos al usuario ninguno de los derechos de explotación reconocidos por la normativa vigente en materia de propiedad intelectual sobre los mismos.`,
        `Las marcas, nombres comerciales o signos distintivos son titularidad de ${BUSINESS_CONFIG.name} o terceros, sin que pueda entenderse que el acceso al sitio web atribuya ningún derecho sobre las citadas marcas, nombres comerciales y/o signos distintivos.`,
        `Queda prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra actividad que se pueda realizar con los contenidos del sitio web sin la autorización previa y por escrito de ${BUSINESS_CONFIG.name}`
      ]
    },
    {
      title: "5. Exclusión de Garantías y Responsabilidad",
      content: [
        `${BUSINESS_CONFIG.name} no se hace responsable, en ningún caso, de los daños y perjuicios de cualquier naturaleza que pudieran ocasionar, a título enunciativo:`,
        "• Errores u omisiones en los contenidos.",
        "• Falta de disponibilidad del sitio web o la transmisión de virus o programas maliciosos o lesivos en los contenidos, a pesar de haber adoptado todas las medidas tecnológicas necesarias para evitarlo.",
        "• Falta de fiabilidad, utilidad o disponibilidad de los contenidos transmitidos, difundidos, almacenados, recibidos, obtenidos o puestos a disposición.",
        "",
        `${BUSINESS_CONFIG.name} se reserva el derecho a suspender temporalmente, y sin necesidad de previo aviso, la accesibilidad al sitio web con motivo de operaciones de mantenimiento, reparación, actualización o mejora.`
      ]
    },
    {
      title: "6. Enlaces",
      content: [
        `En el caso de que en el sitio web se dispusiesen enlaces o hipervínculos hacia otros sitios de Internet, ${BUSINESS_CONFIG.name} no ejercerá ningún tipo de control sobre dichos sitios y contenidos.`,
        `${BUSINESS_CONFIG.name} no asume ninguna responsabilidad por los contenidos de algún enlace perteneciente a un sitio web ajeno, ni garantiza la disponibilidad técnica, calidad, fiabilidad, exactitud, amplitud, veracidad, validez y constitucionalidad de cualquier material o información contenida en ninguno de dichos hipervínculos u otros sitios de Internet.`,
        "La inclusión de estas conexiones externas no implicará ningún tipo de asociación, fusión o participación con las entidades conectadas."
      ]
    },
    {
      title: "7. Protección de Datos",
      content: [
        "Para más información sobre el tratamiento de datos personales, consulte nuestra Política de Privacidad y RGPD.",
        `${BUSINESS_CONFIG.name} cumple con las directrices del Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo de 27 de abril de 2016 relativo a la protección de las personas físicas (RGPD), la Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), y demás normativa aplicable.`
      ]
    },
    {
      title: "8. Legislación Aplicable y Jurisdicción",
      content: [
        "El presente Aviso Legal se rige en todos y cada uno de sus extremos por la ley española.",
        `Para la resolución de cualquier controversia o conflicto que pueda surgir en relación con el sitio web o las actividades en él desarrolladas, será de aplicación la legislación española, sometiéndose las partes expresamente a los Juzgados y Tribunales de ${BUSINESS_CONFIG.legal.jurisdiccion}, con renuncia expresa a cualquier otro fuero que pudiera corresponderles.`
      ]
    }
  ]
};

export const TERMINOS_CONDICIONES: LegalData = {
  companyName: BUSINESS_CONFIG.name,
  companyAddress: BUSINESS_CONFIG.address.full,
  companyEmail: BUSINESS_CONFIG.contact.supportEmail,
  companyPhone: BUSINESS_CONFIG.contact.phone,
  cif: BUSINESS_CONFIG.cif,
  lastUpdated: BUSINESS_CONFIG.legal.lastUpdated,
  sections: [
    {
      title: "1. Aceptación de los Términos",
      content: [
        "Al acceder y utilizar este sitio web, usted acepta estar sujeto a los siguientes términos y condiciones de uso.",
        "Si no está de acuerdo con estos términos, le rogamos que no utilice este sitio web.",
        "Nos reservamos el derecho de modificar estos términos en cualquier momento. Su uso continuado del sitio web después de cualquier cambio constituye su aceptación de los nuevos términos."
      ]
    },
    {
      title: "2. Uso del Servicio",
      content: [
        "Nuestro sitio web ofrece información sobre nuestro restaurante, menú, servicios de reserva y contacto.",
        "Los servicios ofrecidos incluyen:",
        "• Visualización de nuestra carta y menú.",
        "• Sistema de reservas online.",
        "• Información de contacto y ubicación.",
        "• Pedidos para recoger (si aplica).",
        "",
        "Usted se compromete a utilizar estos servicios únicamente para fines legales y de acuerdo con estos términos."
      ]
    },
    {
      title: "3. Reservas",
      content: [
        "Las reservas realizadas a través de nuestro sitio web están sujetas a disponibilidad.",
        "Nos reservamos el derecho de confirmar, modificar o cancelar cualquier reserva.",
        "En caso de cancelación por nuestra parte, le notificaremos con la mayor antelación posible.",
        "Le rogamos que nos notifique cualquier cancelación o modificación de su reserva con al menos 24 horas de antelación.",
        "Las reservas no confirmadas podrán ser canceladas automáticamente transcurridos 15 minutos desde la hora reservada."
      ]
    },
    {
      title: "4. Precios y Disponibilidad",
      content: [
        "Todos los precios mostrados en el sitio web están expresados en euros (€) e incluyen IVA, salvo que se indique lo contrario.",
        "Nos reservamos el derecho de modificar los precios en cualquier momento sin previo aviso.",
        "La disponibilidad de platos y productos está sujeta a existencias.",
        "Nos reservamos el derecho de retirar cualquier producto o plato del menú sin previo aviso.",
        "En caso de error en los precios publicados, nos reservamos el derecho de corregirlos."
      ]
    },
    {
      title: "5. Alergias e Intolerancias",
      content: [
        "Es responsabilidad del cliente informar al personal del restaurante sobre cualquier alergia o intolerancia alimentaria.",
        "Aunque hacemos todo lo posible por proporcionar información precisa sobre alérgenos, no podemos garantizar la ausencia total de trazas de alérgenos en nuestros platos.",
        "La información sobre alérgenos está disponible previa solicitud.",
        "No nos hacemos responsables de reacciones alérgicas si no se nos ha informado previamente de las alergias o intolerancias."
      ]
    },
    {
      title: "6. Política de Cancelación",
      content: [
        "Para reservas individuales (hasta 6 personas):",
        "• Cancelación gratuita hasta 24 horas antes de la reserva.",
        "• Cancelaciones con menos de 24 horas de antelación pueden estar sujetas a cargos.",
        "",
        "Para grupos (más de 6 personas):",
        "• Se requiere confirmación y posible depósito.",
        "• Cancelación gratuita hasta 48 horas antes de la reserva.",
        "• Cancelaciones tardías pueden implicar la pérdida del depósito.",
        "",
        "Para eventos especiales, se aplicarán condiciones específicas que se comunicarán en el momento de la reserva."
      ]
    },
    {
      title: "7. Comportamiento del Cliente",
      content: [
        "Nos reservamos el derecho de admisión y permanencia en nuestro establecimiento.",
        "Los clientes deben mantener un comportamiento respetuoso con el personal y otros clientes.",
        "Está prohibido:",
        "• Fumar en el interior del establecimiento (según normativa vigente).",
        "• Introducir alimentos o bebidas del exterior.",
        "• Realizar actividades que molesten a otros clientes.",
        "• Dañar las instalaciones o el mobiliario.",
        "",
        "El incumplimiento de estas normas puede resultar en la expulsión del establecimiento sin derecho a reembolso."
      ]
    },
    {
      title: "8. Propiedad Intelectual",
      content: [
        `Todo el contenido de este sitio web, incluyendo textos, imágenes, logotipos, fotografías y diseño, es propiedad de ${BUSINESS_CONFIG.name} o se utiliza con permiso.`,
        "Está prohibida la reproducción, distribución o uso comercial de cualquier contenido sin autorización expresa.",
        "Las fotografías de los platos son orientativas y pueden no reflejar exactamente la presentación final."
      ]
    },
    {
      title: "9. Limitación de Responsabilidad",
      content: [
        `${BUSINESS_CONFIG.name} no se hace responsable de:`,
        "• Daños indirectos o consecuentes derivados del uso de nuestros servicios.",
        "• Pérdida de datos o interrupciones del servicio web.",
        "• Errores u omisiones en la información del sitio web.",
        "• Problemas técnicos que impidan realizar reservas online.",
        "",
        "Nuestra responsabilidad se limita al importe pagado por los servicios contratados."
      ]
    },
    {
      title: "10. Menores de Edad",
      content: [
        "No se servirán bebidas alcohólicas a menores de 18 años.",
        "Nos reservamos el derecho de solicitar identificación para verificar la edad.",
        "Los menores deben estar acompañados por un adulto responsable.",
        "Los padres o tutores son responsables del comportamiento de los menores a su cargo."
      ]
    },
    {
      title: "11. Reclamaciones",
      content: [
        "Si tiene alguna queja o reclamación sobre nuestros servicios, puede:",
        "• Comunicarlo directamente al personal del restaurante.",
        `• Enviarnos un correo electrónico a: ${BUSINESS_CONFIG.contact.supportEmail}`,
        "• Utilizar las hojas de reclamaciones oficiales disponibles en el establecimiento.",
        "",
        "Nos comprometemos a responder a todas las reclamaciones en un plazo máximo de 15 días laborables.",
        "Puede presentar reclamaciones ante las autoridades de consumo competentes."
      ]
    },
    {
      title: "12. Modificaciones",
      content: [
        "Nos reservamos el derecho de modificar estos términos y condiciones en cualquier momento.",
        "Las modificaciones entrarán en vigor desde su publicación en el sitio web.",
        "Es responsabilidad del usuario revisar periódicamente estos términos.",
        "El uso continuado del sitio web tras la publicación de cambios constituye la aceptación de los mismos."
      ]
    },
    {
      title: "13. Legislación Aplicable",
      content: [
        "Estos términos y condiciones se rige por la legislación española.",
        `Cualquier disputa será resuelta por los tribunales de ${BUSINESS_CONFIG.legal.jurisdiccion}, España.`,
        "En caso de conflicto entre estos términos y cualquier otra comunicación, prevalecerán estos términos.",
        "Si alguna disposición de estos términos se considera inválida, las demás disposiciones seguirán siendo válidas."
      ]
    },
    {
      title: "14. Contacto",
      content: [
        "Para cualquier consulta sobre estos términos y condiciones, puede contactarnos:",
        `• Email: ${BUSINESS_CONFIG.contact.supportEmail}`,
        `• Teléfono: ${BUSINESS_CONFIG.contact.phone}`,
        `• Dirección: ${BUSINESS_CONFIG.address.full}`,
        "",
        "Horario de atención: [Especificar horario]"
      ]
    }
  ]
};

