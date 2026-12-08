/** Interface translations. Dataset language codes remain independent. */
(function (global) {
    'use strict';
    const ConversaAI = global.ConversaAI = global.ConversaAI || {};
    const lang = new URLSearchParams(global.location.search).get('ui') === 'en' ? 'en' : 'es';
    const english = Object.freeze({
    "ConversaAI — Dashboard de Análisis NLP": "ConversaAI — NLP Analytics Dashboard",
    "Navegación principal": "Main navigation",
    "Cerrar menú lateral": "Close sidebar",
    "Abrir menú": "Open menu",
    "Filtrar por idioma": "Filter data by language",
    "Cambiar tema": "Change theme",
    "Análisis": "Analytics",
    "Resumen General": "Overview",
    "Comparativa de Modelos": "Model Comparison",
    "Análisis de Frustración": "Frustration Analysis",
    "Recomendaciones": "Recommendations",
    "Configuración": "Settings",
    "Cambiar Tema": "Change Theme",
    "Exportar": "Export",
    "Análisis de Modelos NLP": "NLP Model Analysis",
    "Pipeline de sentimiento, intención y predicción de churn — Español & Portugués": "Sentiment, intent and churn prediction pipeline — Spanish & Portuguese",
    "4 Modelos": "4 Models",
    ">95% Precisión": ">95% Accuracy",
    "Mejor Precisión": "Best Accuracy",
    "Reviews de Entrenamiento": "Training Reviews",
    "ES + PT combinados": "ES + PT combined",
    "Detección Frustración": "Frustration Detection",
    "Datos de demostración": "Demo data",
    "Vista de demostración: las métricas y recomendaciones son ilustrativas, no resultados operativos en tiempo real.": "Demo view: metrics and recommendations are illustrative, not live operational results.",
    "Latencia BERT Promedio": "Average BERT Latency",
    "15× más lento que TF-IDF": "15× slower than TF-IDF",
    "Distribución de Sentimiento": "Sentiment Distribution",
    "Todos": "All",
    "Distribución de Intenciones": "Intent Distribution",
    "Volumen de Mensajes por Día (últimos 30 días)": "Daily Message Volume (last 30 days)",
    "Modelos Implementados": "Implemented Models",
    "Modelo": "Model",
    "Arquitectura": "Architecture",
    "Idioma": "Language",
    "Precisión": "Accuracy",
    "Latencia": "Latency",
    "Estado": "Status",
    "Precisión por Modelo (%)": "Accuracy by Model (%)",
    "Latencia por Review (ms)": "Latency per Review (ms)",
    "Comparativa Multidimensional": "Multidimensional Comparison",
    "F1-Score por Clase de Sentimiento": "F1 Score by Sentiment Class",
    "Riesgo CRÍTICO": "CRITICAL Risk",
    "Acción inmediata": "Immediate action",
    "Riesgo ALTO": "HIGH Risk",
    "Asignar senior": "Assign senior agent",
    "Riesgo BAJO": "LOW Risk",
    "Monitorear": "Monitor",
    "Distribución de Riesgo Churn": "Churn Risk Distribution",
    "Frustración Promedio por Intención": "Average Frustration by Intent",
    "Evolución de Frustración Promedio (últimos 30 días)": "Average Frustration Trend (last 30 days)",
    "Acciones priorizadas basadas en análisis de conversaciones no resueltas, niveles de frustración y predicción de churn de los modelos NLP.": "Prioritized actions based on unresolved conversations, frustration levels and NLP model churn predictions.",
    "Descargar CSV": "Download CSV",
    "Configuración Técnica de Modelos": "Technical Model Configuration",
    "Acción completada": "Action completed",
    "Todos los idiomas": "All languages",
    "🇪🇸 Español": "🇪🇸 Spanish",
    "🇧🇷 Portugués": "🇧🇷 Portuguese",
    "Distribución de sentimiento": "Sentiment distribution",
    "Distribución de intenciones": "Intent distribution",
    "Volumen de mensajes por día": "Daily message volume",
    "Precisión por modelo": "Accuracy by model",
    "Latencia por modelo": "Latency by model",
    "Radar comparativa de modelos": "Model comparison radar",
    "F1 por clase": "F1 by class",
    "Distribución de riesgo de churn": "Churn risk distribution",
    "Frustración por intención": "Frustration by intent",
    "Evolución de frustración": "Frustration trend",
    "En Producción": "Production",
    "En Pruebas": "Testing",
    "Español": "Spanish",
    "Portugués": "Portuguese",
    "Benchmark de comparativa": "Comparison benchmark",
    "Análisis de sentimiento en Español": "Spanish sentiment analysis",
    "Análisis de sentimiento en Portugués": "Portuguese sentiment analysis",
    "Sentimiento + Intención multilenguaje": "Multilingual sentiment + intent",
    "Precisión (%)": "Accuracy (%)",
    "Latencia (ms)": "Latency (ms)",
    "Velocidad": "Speed",
    "Cobertura": "Coverage",
    "Positivo": "Positive",
    "Negativo": "Negative",
    "Neutro": "Neutral",
    "Mensajes (%)": "Messages (%)",
    "Consulta": "Inquiry",
    "Reclamo": "Complaint",
    "Facturación": "Billing",
    "Prob. Técnico": "Technical issue",
    "Cancelación": "Cancellation",
    "Resuelto": "Resolved",
    "Bajo": "Low",
    "Medio": "Medium",
    "Alto": "High",
    "Crítico": "Critical",
    "Frustración Promedio": "Average Frustration",
    "Acción inmediata: retención proactiva": "Immediate action: proactive retention",
    "8% de conversaciones en riesgo crítico detectadas. Contactar por canal prioritario y ofrecer compensación o escalamiento a nivel superior.": "8% of conversations are at critical risk. Contact customers through a priority channel and offer compensation or escalation.",
    "Revisar calidad de atención — Alto riesgo de churn": "Review service quality — High churn risk",
    "17% de conversaciones con frustración alta. Asignar agentes senior y revisar scripts de respuesta para intenciones de reclamo y cancelación.": "17% of conversations show high frustration. Assign senior agents and review response scripts for complaints and cancellation requests.",
    "Problemas técnicos recurrentes": "Recurring technical issues",
    "Escalado frecuente de \"problema_tecnico\". Crear base de conocimientos interna y mejorar el flujo de resolución automatizada.": "Frequent escalation of technical issues. Build an internal knowledge base and improve automated resolution workflows.",
    "Automatizar respuestas de facturación": "Automate billing responses",
    "18% de mensajes son consultas de facturación. Implementar chatbot de autoservicio para reducir carga del agente en un ~40%.": "18% of messages concern billing. Implement a self-service chatbot to reduce agent workload by approximately 40%.",
    "Monitorear métricas de XLM-R en producción": "Monitor XLM-R production metrics",
    "XLM-R está en fase de pruebas con 97.2% de precisión. Planificar despliegue gradual con A/B testing frente a RoBERTuito.": "XLM-R is being tested with 97.2% accuracy. Plan a gradual rollout with A/B testing against RoBERTuito.",
    "Expandir cobertura en Portugués": "Expand Portuguese coverage",
    "BERTimbau cubre 73K reviews PT vs 200K de RoBERTuito en ES. Recolectar más datos PT para balancear entrenamiento.": "BERTimbau covers 73K Portuguese reviews versus RoBERTuito's 200K Spanish reviews. Collect more Portuguese data to balance training.",
    "📊 Reporte JSON descargado con todos los datos del dashboard.": "📊 JSON report with all dashboard data downloaded.",
    "📄 CSV de recomendaciones descargado.": "📄 Recommendations CSV downloaded.",
    "Filtro aplicado:": "Filter applied:",
    "Prioridad,Título,Acción": "Priority,Title,Action"
});
    const spanish = Object.freeze({ CRITICAL: 'CRÍTICO', HIGH: 'ALTO', MEDIUM: 'MEDIO', LOW: 'BAJO' });
    function t(value) {
        if (typeof value !== 'string') return value;
        const key = value.trim().replace(/\s+/g, ' ');
        const dictionary = lang === 'en' ? english : spanish;
        return Object.hasOwn(dictionary, key) ? dictionary[key] : value;
    }
    function apply(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (node.parentElement.closest('script, style, #uiLanguage')) continue;
            const raw = node.nodeValue;
            const translated = t(raw);
            if (translated !== raw) node.nodeValue = raw.match(/^\s*/)[0] + translated + raw.match(/\s*$/)[0];
        }
        root.querySelectorAll('[aria-label], [title], [placeholder]').forEach(el => {
            for (const attr of ['aria-label', 'title', 'placeholder']) {
                if (el.hasAttribute(attr)) el.setAttribute(attr, t(el.getAttribute(attr)));
            }
        });
    }
    function init() {
        document.documentElement.lang = lang;
        document.title = t(document.title);
        apply(document.body);
        const select = document.getElementById('uiLanguage');
        select.value = lang;
        select.addEventListener('change', () => {
            const url = new URL(global.location.href);
            url.searchParams.set('ui', select.value);
            global.location.assign(url.href);
        });
    }
    ConversaAI.I18n = { lang, t, apply, init };
})(window);
