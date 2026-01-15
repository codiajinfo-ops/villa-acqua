import { BUSINESS_CONFIG } from '../config/business';

export interface PrivacySection {
  title: string;
  content: string[];
}

export interface PrivacyData {
  companyName: string;
  companyAddress: string;
  companyEmail: string;
  companyPhone: string;
  cif: string;
  dpo?: {
    name: string;
    email: string;
  };
  lastUpdated: string;
  sections: PrivacySection[];
}

export const PRIVACY_POLICY: PrivacyData = {
  companyName: BUSINESS_CONFIG.name,
  companyAddress: BUSINESS_CONFIG.address.full,
  companyEmail: BUSINESS_CONFIG.contact.privacyEmail,
  companyPhone: BUSINESS_CONFIG.contact.phone,
  cif: BUSINESS_CONFIG.cif,
  dpo: {
    name: "Delegado de Protección de Datos",
    email: BUSINESS_CONFIG.contact.dpoEmail
  },
  lastUpdated: BUSINESS_CONFIG.legal.lastUpdated,
  sections: [
    {
      title: "1. Responsable del Tratamiento",
      content: [
        "El responsable del tratamiento de sus datos personales es:",
        `• Identidad: ${BUSINESS_CONFIG.name}`,
        `• CIF: ${BUSINESS_CONFIG.cif}`,
        `• Dirección: ${BUSINESS_CONFIG.address.full}`,
        `• Correo electrónico: ${BUSINESS_CONFIG.contact.privacyEmail}`,
        `• Teléfono: ${BUSINESS_CONFIG.contact.phone}`,
        `• Delegado de Protección de Datos: ${BUSINESS_CONFIG.contact.dpoEmail}`
      ]
    },
    {
      title: "2. Finalidad del Tratamiento de Datos",
      content: [
        "Los datos personales que recabamos serán tratados con las siguientes finalidades:",
        "• Gestión de reservas: Para procesar y confirmar sus reservas en nuestro restaurante.",
        "• Atención al cliente: Para responder a sus consultas, sugerencias y reclamaciones.",
        "• Marketing y comunicaciones: Para enviarle información sobre nuestros servicios, eventos especiales y promociones (solo con su consentimiento previo).",
        "• Cumplimiento legal: Para cumplir con las obligaciones legales aplicables (fiscales, contables, etc.).",
        "• Mejora de servicios: Para analizar y mejorar la calidad de nuestros servicios."
      ]
    },
    {
      title: "3. Base Legal del Tratamiento",
      content: [
        "El tratamiento de sus datos personales se basa en:",
        "• Ejecución de un contrato: Cuando realiza una reserva o solicita nuestros servicios.",
        "• Consentimiento: Para el envío de comunicaciones comerciales.",
        "• Interés legítimo: Para la mejora de nuestros servicios y la gestión de reclamaciones.",
        "• Obligación legal: Para cumplir con las normativas fiscales y contables aplicables."
      ]
    },
    {
      title: "4. Datos Personales Recabados",
      content: [
        "Podemos recopilar las siguientes categorías de datos personales:",
        "• Datos de identificación: Nombre, apellidos, DNI/NIE.",
        "• Datos de contacto: Dirección de correo electrónico, número de teléfono, dirección postal.",
        "• Datos de reserva: Fecha, hora, número de comensales, preferencias alimentarias.",
        "• Datos de navegación: Dirección IP, cookies, datos de uso del sitio web.",
        "• Datos comerciales: Historial de reservas, preferencias de comunicación."
      ]
    },
    {
      title: "5. Conservación de Datos",
      content: [
        "Sus datos personales serán conservados durante los siguientes períodos:",
        "• Datos de reservas: Durante el tiempo necesario para la prestación del servicio y posteriormente durante 5 años para el cumplimiento de obligaciones legales.",
        "• Datos de marketing: Hasta que retire su consentimiento o solicite la baja de nuestras comunicaciones.",
        "• Datos de navegación (cookies): Según lo establecido en nuestra Política de Cookies.",
        "Transcurridos estos plazos, los datos serán eliminados o anonimizados de forma segura."
      ]
    },
    {
      title: "6. Destinatarios de los Datos",
      content: [
        "Sus datos personales podrán ser comunicados a:",
        "• Proveedores de servicios: Empresas que nos prestan servicios de hosting, email marketing, gestión de reservas, y otros servicios tecnológicos necesarios para nuestra actividad.",
        "• Administraciones públicas: Cuando sea necesario para el cumplimiento de obligaciones legales (Agencia Tributaria, etc.).",
        "• Encargados de tratamiento: Que actúan bajo nuestras instrucciones y están sujetos a obligaciones de confidencialidad.",
        "No cedemos ni vendemos sus datos personales a terceros con fines comerciales."
      ]
    },
    {
      title: "7. Transferencias Internacionales",
      content: [
        "Algunos de nuestros proveedores de servicios pueden estar ubicados fuera del Espacio Económico Europeo (EEE).",
        "En estos casos, garantizamos que:",
        "• Las transferencias se realizan a países con un nivel de protección adecuado reconocido por la Comisión Europea.",
        "• Se aplican las garantías apropiadas, como las Cláusulas Contractuales Tipo aprobadas por la Comisión Europea.",
        "• Se implementan medidas de seguridad adicionales para proteger sus datos."
      ]
    },
    {
      title: "8. Derechos del Interesado",
      content: [
        "Conforme al Reglamento General de Protección de Datos (RGPD), usted tiene derecho a:",
        "• Derecho de acceso: Obtener información sobre si estamos tratando sus datos personales y, en su caso, acceder a ellos.",
        "• Derecho de rectificación: Solicitar la corrección de datos inexactos o incompletos.",
        "• Derecho de supresión: Solicitar la eliminación de sus datos cuando ya no sean necesarios o el tratamiento sea ilícito.",
        "• Derecho de limitación: Solicitar la limitación del tratamiento en determinadas circunstancias.",
        "• Derecho de oposición: Oponerse al tratamiento de sus datos por motivos relacionados con su situación particular.",
        "• Derecho a la portabilidad: Recibir sus datos en un formato estructurado y de uso común, y transmitirlos a otro responsable.",
        "• Derecho a retirar el consentimiento: En cualquier momento, sin que ello afecte a la licitud del tratamiento previo.",
        "• Derecho a presentar una reclamación: Ante la Agencia Española de Protección de Datos (www.aepd.es).",
        "",
        "Para ejercer sus derechos, puede contactarnos en:",
        `• Email: ${BUSINESS_CONFIG.contact.privacyEmail}`,
        `• Correo postal: ${BUSINESS_CONFIG.address.full}`,
        "",
        "Deberá acreditar su identidad mediante copia de DNI o documento equivalente."
      ]
    },
    {
      title: "9. Medidas de Seguridad",
      content: [
        "Hemos implementado medidas técnicas y organizativas apropiadas para garantizar la seguridad de sus datos personales:",
        "• Cifrado de datos: Utilizamos protocolos SSL/TLS para proteger la transmisión de datos.",
        "• Control de acceso: Solo el personal autorizado tiene acceso a sus datos personales.",
        "• Copias de seguridad: Realizamos copias de seguridad periódicas para prevenir la pérdida de datos.",
        "• Formación del personal: Nuestro equipo recibe formación regular sobre protección de datos.",
        "• Auditorías de seguridad: Realizamos revisiones periódicas de nuestras medidas de seguridad.",
        "• Protección contra malware: Utilizamos software antivirus y cortafuegos actualizados."
      ]
    },
    {
      title: "10. Cookies y Tecnologías Similares",
      content: [
        "Nuestro sitio web utiliza cookies y tecnologías similares. Para más información, consulte nuestra Política de Cookies.",
        "Las cookies nos permiten:",
        "• Recordar sus preferencias y configuraciones.",
        "• Analizar el uso del sitio web para mejorar su funcionamiento.",
        "• Personalizar el contenido y los anuncios.",
        "",
        "Puede configurar su navegador para rechazar las cookies, aunque esto puede afectar a la funcionalidad del sitio web."
      ]
    },
    {
      title: "11. Menores de Edad",
      content: [
        "Nuestros servicios están dirigidos a personas mayores de 18 años.",
        "No recopilamos intencionadamente datos personales de menores de edad sin el consentimiento de sus padres o tutores legales.",
        "Si tiene conocimiento de que un menor ha proporcionado datos personales sin autorización, por favor contáctenos para que podamos eliminar dicha información."
      ]
    },
    {
      title: "12. Modificaciones de la Política de Privacidad",
      content: [
        "Nos reservamos el derecho a modificar esta Política de Privacidad en cualquier momento.",
        "Cualquier cambio será publicado en esta página con la fecha de actualización correspondiente.",
        "Le recomendamos revisar periódicamente esta política para estar informado sobre cómo protegemos sus datos.",
        "Si realizamos cambios sustanciales, le notificaremos por correo electrónico o mediante un aviso destacado en nuestro sitio web."
      ]
    },
    {
      title: "13. Contacto",
      content: [
        "Para cualquier consulta sobre esta Política de Privacidad o sobre el tratamiento de sus datos personales, puede contactarnos:",
        `• Email: ${BUSINESS_CONFIG.contact.privacyEmail}`,
        `• Teléfono: ${BUSINESS_CONFIG.contact.phone}`,
        `• Dirección postal: ${BUSINESS_CONFIG.address.full}`,
        `• Delegado de Protección de Datos: ${BUSINESS_CONFIG.contact.dpoEmail}`,
        "",
        "Nos comprometemos a responder a su solicitud en el plazo máximo de un mes desde su recepción."
      ]
    },
    {
      title: "14. Legislación Aplicable",
      content: [
        "Esta Política de Privacidad se rige por la legislación española y europea en materia de protección de datos:",
        "• Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016 (RGPD).",
        "• Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).",
        "• Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE)."
      ]
    }
  ]
};

