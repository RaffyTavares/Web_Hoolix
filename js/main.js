/* ============================================================================
   ARCHIVO: main.js
   DESCRIPCIÓN: Script principal con toda la funcionalidad JavaScript
   AUTOR: Hoolix - Agencia Digital
   FECHA: Febrero 2026
   ============================================================================ */

'use strict';

/* ============================================================================
   TABLA DE CONTENIDOS:
   1. Variables Globales y Configuración
   2. Navegación y Menú Móvil
   3. Scroll Effects (Header, Botón Volver Arriba)
   4. Navegación Suave (Smooth Scroll)
   5. Formulario de Contacto
   6. Acordeón FAQ
   7. Filtros de Portafolio
   8. Animaciones al Scroll (Intersection Observer)
   9. Contador Animado de Estadísticas
   10. Inicialización
   ============================================================================ */


/* ============================================================================
   1. VARIABLES GLOBALES Y CONFIGURACIÓN
   ============================================================================ */

// Selección de elementos del DOM
const elementos = {
    // Navegación
    encabezado: document.getElementById('encabezado'),
    botonMenu: document.getElementById('boton-menu'),
    menuNavegacion: document.getElementById('menu-navegacion'),
    enlacesNavegacion: document.querySelectorAll('.navegacion__enlace'),
    
    // Botón scroll arriba
    botonScrollArriba: document.getElementById('boton-scroll-arriba'),
    
    // Formulario de contacto
    formularioContacto: document.getElementById('formulario-contacto'),
    
    // FAQ
    preguntasFAQ: document.querySelectorAll('.faq__pregunta'),
    
    // Filtros de portafolio
    botonesFiltroProbables: document.querySelectorAll('.filtro-boton'),
    proyectosProbables: document.querySelectorAll('.tarjeta-proyecto-completa'),
    
    // Estadísticas animadas
    contadores: document.querySelectorAll('[data-contador]')
};


/* ============================================================================
   2. NAVEGACIÓN Y MENÚ MÓVIL
   ============================================================================ */

/**
 * Inicializar funcionalidad de navegación
 */
function inicializarNavegacion() {
    if (!elementos.botonMenu || !elementos.menuNavegacion) return;
    
    // Toggle menú móvil
    elementos.botonMenu.addEventListener('click', toggleMenuMovil);
    
    // Cerrar menú al hacer clic en un enlace
    elementos.enlacesNavegacion.forEach(enlace => {
        enlace.addEventListener('click', () => {
            if (elementos.menuNavegacion.classList.contains('activo')) {
                cerrarMenuMovil();
            }
        });
    });
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navegacion') && elementos.menuNavegacion.classList.contains('activo')) {
            cerrarMenuMovil();
        }
    });
}

/**
 * Alternar menú móvil
 */
function toggleMenuMovil() {
    elementos.menuNavegacion.classList.toggle('activo');
    elementos.botonMenu.classList.toggle('activo');
    document.body.classList.toggle('menu-abierto');
    
    // Actualizar aria-expanded
    const estaAbierto = elementos.menuNavegacion.classList.contains('activo');
    elementos.botonMenu.setAttribute('aria-expanded', estaAbierto);
}

/**
 * Cerrar menú móvil
 */
function cerrarMenuMovil() {
    elementos.menuNavegacion.classList.remove('activo');
    elementos.botonMenu.classList.remove('activo');
    document.body.classList.remove('menu-abierto');
    elementos.botonMenu.setAttribute('aria-expanded', 'false');
}


/* ============================================================================
   3. SCROLL EFFECTS (HEADER, BOTÓN VOLVER ARRIBA)
   ============================================================================ */

/**
 * Inicializar efectos de scroll
 */
function inicializarScrollEffects() {
    window.addEventListener('scroll', () => {
        efectoScrollHeader();
        toggleBotonScrollArriba();
    });
    
    // Funcionalidad del botón volver arriba
    if (elementos.botonScrollArriba) {
        elementos.botonScrollArriba.addEventListener('click', scrollHaciaArriba);
    }
}

/**
 * Efecto de scroll en el header
 */
function efectoScrollHeader() {
    if (!elementos.encabezado) return;
    
    if (window.scrollY > 50) {
        elementos.encabezado.classList.add('encabezado--scroll');
    } else {
        elementos.encabezado.classList.remove('encabezado--scroll');
    }
}

/**
 * Mostrar/ocultar botón de volver arriba
 */
function toggleBotonScrollArriba() {
    if (!elementos.botonScrollArriba) return;
    
    if (window.scrollY > 300) {
        elementos.botonScrollArriba.classList.add('visible');
    } else {
        elementos.botonScrollArriba.classList.remove('visible');
    }
}

/**
 * Scroll suave hacia arriba
 */
function scrollHaciaArriba() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


/* ============================================================================
   4. NAVEGACIÓN SUAVE (SMOOTH SCROLL)
   ============================================================================ */

/**
 * Inicializar smooth scroll para enlaces internos
 */
function inicializarSmoothScroll() {
    const enlacesInternos = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    
    enlacesInternos.forEach(enlace => {
        enlace.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = enlace.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Ajuste por header fijo
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}


/* ============================================================================
   5. FORMULARIO DE CONTACTO
   ============================================================================ */

/**
 * Inicializar validación y envío de formulario
 */
function inicializarFormulario() {
    if (!elementos.formularioContacto) return;
    
    elementos.formularioContacto.addEventListener('submit', manejarEnvioFormulario);
    
    // Validación en tiempo real
    const campos = elementos.formularioContacto.querySelectorAll('input, textarea, select');
    campos.forEach(campo => {
        campo.addEventListener('blur', () => validarCampo(campo));
        campo.addEventListener('input', () => {
            if (campo.classList.contains('error')) {
                validarCampo(campo);
            }
        });
    });
}

/**
 * Manejar envío del formulario
 */
function manejarEnvioFormulario(e) {
    e.preventDefault();
    
    // Validar todos los campos
    let esValido = true;
    const campos = elementos.formularioContacto.querySelectorAll('input[required], textarea[required], select[required]');
    
    campos.forEach(campo => {
        if (!validarCampo(campo)) {
            esValido = false;
        }
    });
    
    // Validar checkbox de términos
    const checkboxTerminos = document.getElementById('terminos');
    if (checkboxTerminos && !checkboxTerminos.checked) {
        mostrarErrorCampo(checkboxTerminos, 'Debes aceptar los términos y condiciones');
        esValido = false;
    }
    
    if (esValido) {
        enviarFormulario();
    }
}

/**
 * Validar un campo individual
 */
function validarCampo(campo) {
    const valor = campo.value.trim();
    let esValido = true;
    let mensajeError = '';
    
    // Validar campo requerido
    if (campo.hasAttribute('required') && valor === '') {
        mensajeError = 'Este campo es obligatorio';
        esValido = false;
    }
    // Validar email
    else if (campo.type === 'email' && valor !== '') {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(valor)) {
            mensajeError = 'Por favor ingresa un email válido';
            esValido = false;
        }
    }
    // Validar teléfono
    else if (campo.type === 'tel' && valor !== '') {
        const regexTelefono = /^[\d\s\+\-\(\)]+$/;
        if (!regexTelefono.test(valor)) {
            mensajeError = 'Por favor ingresa un teléfono válido';
            esValido = false;
        }
    }
    // Validar mensaje mínimo
    else if (campo.id === 'mensaje' && valor !== '' && valor.length < 10) {
        mensajeError = 'El mensaje debe tener al menos 10 caracteres';
        esValido = false;
    }
    
    if (esValido) {
        limpiarErrorCampo(campo);
    } else {
        mostrarErrorCampo(campo, mensajeError);
    }
    
    return esValido;
}

/**
 * Mostrar error en un campo
 */
function mostrarErrorCampo(campo, mensaje) {
    campo.classList.add('error');
    
    // Buscar o crear elemento de error
    const campoContainer = campo.closest('.campo-formulario, .campo-formulario-checkbox');
    let errorElement = campoContainer.querySelector('.campo-formulario__error');
    
    if (errorElement) {
        errorElement.textContent = mensaje;
    }
}

/**
 * Limpiar error de un campo
 */
function limpiarErrorCampo(campo) {
    campo.classList.remove('error');
    
    const campoContainer = campo.closest('.campo-formulario, .campo-formulario-checkbox');
    const errorElement = campoContainer.querySelector('.campo-formulario__error');
    
    if (errorElement) {
        errorElement.textContent = '';
    }
}

/**
 * Enviar formulario (simulado)
 */
function enviarFormulario() {
    const mensajeElement = document.getElementById('mensaje-formulario');
    const botonSubmit = elementos.formularioContacto.querySelector('button[type="submit"]');
    
    // Deshabilitar botón y mostrar estado de carga
    botonSubmit.disabled = true;
    botonSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    
    // Simular envío (aquí iría la petición AJAX real)
    setTimeout(() => {
        // Mostrar mensaje de éxito
        mensajeElement.className = 'formulario__mensaje formulario__mensaje--exito';
        mensajeElement.innerHTML = '<i class="fas fa-check-circle"></i> ¡Mensaje enviado con éxito! Te responderemos pronto.';
        
        // Resetear formulario
        elementos.formularioContacto.reset();
        
        // Restaurar botón
        botonSubmit.disabled = false;
        botonSubmit.innerHTML = 'Enviar mensaje <i class="fas fa-paper-plane"></i>';
        
        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            mensajeElement.className = 'formulario__mensaje';
            mensajeElement.innerHTML = '';
        }, 5000);
    }, 2000);
}


/* ============================================================================
   6. ACORDEÓN FAQ
   ============================================================================ */

/**
 * Inicializar acordeón de preguntas frecuentes
 */
function inicializarFAQ() {
    if (elementos.preguntasFAQ.length === 0) return;
    
    elementos.preguntasFAQ.forEach(pregunta => {
        pregunta.addEventListener('click', () => togglePreguntaFAQ(pregunta));
    });
}

/**
 * Alternar pregunta del FAQ
 */
function togglePreguntaFAQ(pregunta) {
    const item = pregunta.closest('.faq__item');
    const respuesta = item.querySelector('.faq__respuesta');
    const estaAbierto = pregunta.getAttribute('aria-expanded') === 'true';
    
    // Cerrar todas las demás preguntas (opcional)
    // elementos.preguntasFAQ.forEach(p => {
    //     if (p !== pregunta) {
    //         p.setAttribute('aria-expanded', 'false');
    //         p.closest('.faq__item').classList.remove('activo');
    //     }
    // });
    
    // Toggle pregunta actual
    pregunta.setAttribute('aria-expanded', !estaAbierto);
    item.classList.toggle('activo');
}


/* ============================================================================
   7. FILTROS DE PORTAFOLIO
   ============================================================================ */

/**
 * Inicializar filtros de portafolio
 */
function inicializarFiltrosPortafolio() {
    if (elementos.botonesFiltroProbables.length === 0) return;
    
    elementos.botonesFiltroProbables.forEach(boton => {
        boton.addEventListener('click', () => filtrarProyectos(boton));
    });
}

/**
 * Filtrar proyectos por categoría
 */
function filtrarProyectos(boton) {
    const filtro = boton.getAttribute('data-filtro');
    
    // Actualizar botón activo
    elementos.botonesFiltroProbables.forEach(b => b.classList.remove('activo'));
    boton.classList.add('activo');
    
    // Filtrar proyectos
    elementos.proyectosProbables.forEach(proyecto => {
        const categorias = proyecto.getAttribute('data-categoria');
        
        if (filtro === 'todos' || categorias.includes(filtro)) {
            proyecto.style.display = 'block';
            setTimeout(() => {
                proyecto.style.opacity = '1';
                proyecto.style.transform = 'scale(1)';
            }, 10);
        } else {
            proyecto.style.opacity = '0';
            proyecto.style.transform = 'scale(0.8)';
            setTimeout(() => {
                proyecto.style.display = 'none';
            }, 300);
        }
    });
}


/* ============================================================================
   8. ANIMACIONES AL SCROLL (INTERSECTION OBSERVER)
   ============================================================================ */

/**
 * Inicializar animaciones al hacer scroll
 */
function inicializarAnimacionesScroll() {
    const elementosAnimables = document.querySelectorAll('[data-animacion]');
    
    if (elementosAnimables.length === 0) return;
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animado');
                // Opcional: dejar de observar después de animar
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    elementosAnimables.forEach(elemento => observer.observe(elemento));
}


/* ============================================================================
   9. CONTADOR ANIMADO DE ESTADÍSTICAS
   ============================================================================ */

/**
 * Inicializar contadores animados
 */
function inicializarContadoresEstadisticas() {
    const contadores = document.querySelectorAll('[data-contador]');
    
    if (contadores.length === 0) {
        console.log('⚠️ No se encontraron elementos con [data-contador]');
        return;
    }
    
    console.log(`✅ Encontrados ${contadores.length} contadores`);
    
    // Crear observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animado) {
                console.log('🎯 Iniciando animación de contador');
                animarContador(entry.target);
                entry.target.dataset.animado = 'true';
            }
        });
    }, {
        threshold: 0.3
    });
    
    // Observar todos los contadores
    contadores.forEach(contador => {
        observer.observe(contador);
    });
}

/**
 * Animar contador individual
 */
function animarContador(elemento) {
    const valorFinal = parseInt(elemento.getAttribute('data-contador'));
    const sufijo = elemento.getAttribute('data-sufijo') || '';
    
    if (isNaN(valorFinal)) {
        console.error('❌ Valor inválido en data-contador:', elemento);
        return;
    }
    
    console.log(`🔢 Animando de 0 a ${valorFinal}${sufijo}`);
    
    const duracion = 2000;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duracion / frameRate);
    const incremento = valorFinal / totalFrames;
    
    let frameActual = 0;
    let valorActual = 0;
    
    const intervalo = setInterval(() => {
        frameActual++;
        valorActual = Math.min(valorActual + incremento, valorFinal);
        
        elemento.textContent = Math.round(valorActual) + sufijo;
        
        if (frameActual >= totalFrames) {
            elemento.textContent = valorFinal + sufijo;
            clearInterval(intervalo);
            console.log('✅ Animación completada');
        }
    }, frameRate);
}


/* ============================================================================
   10. INICIALIZACIÓN PRINCIPAL
   ============================================================================ */

/**
 * Función principal de inicialización
 * Se ejecuta cuando el DOM está completamente cargado
 */
function inicializar() {
    console.log('🚀 Hoolix - Sitio web cargado correctamente');
    
    // Inicializar todas las funcionalidades
    inicializarNavegacion();
    inicializarScrollEffects();
    inicializarSmoothScroll();
    inicializarFormulario();
    inicializarFAQ();
    inicializarFiltrosPortafolio();
    inicializarAnimacionesScroll();
    inicializarContadoresEstadisticas();
    
    // Ejecutar efectos iniciales
    efectoScrollHeader();
    toggleBotonScrollArriba();
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
} else {
    inicializar();
}


/* ============================================================================
   FUNCIONES DE UTILIDAD ADICIONALES
   ============================================================================ */

/**
 * Detectar si es un dispositivo móvil
 * @returns {Boolean}
 */
function esDispositivoMovil() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

/**
 * Obtener el año actual para el copyright
 */
function actualizarCopyright() {
    const elementoCopyright = document.querySelector('.pie-pagina__copyright');
    if (elementoCopyright) {
        const anioActual = new Date().getFullYear();
        elementoCopyright.textContent = `© ${anioActual} Hoolix. Todos los derechos reservados.`;
    }
}

// Ejecutar actualización de copyright
actualizarCopyright();


/* ============================================================================
   MANEJO DE EVENTOS GLOBALES
   ============================================================================ */

// Prevenir comportamiento por defecto en enlaces vacíos
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href="#"]') || e.target.closest('a[href="#"]')) {
        e.preventDefault();
    }
});

// Manejar resize de ventana
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Cerrar menú móvil si se redimensiona a desktop
        if (window.innerWidth > 768 && elementos.menuNavegacion?.classList.contains('activo')) {
            cerrarMenuMovil();
        }
    }, 250);
});


/* ============================================================================
   ANIMACIÓN DE ESCRITURA DE CÓDIGO
   ============================================================================ */

function animarEscrituraCodigoHero() {
    const elementoCodigo = document.getElementById('codigo-animado');
    
    if (!elementoCodigo) return;
    
    const codigoHTML = `<span class="codigo-tag">&lt;div</span> <span class="codigo-attr">class</span>=<span class="codigo-string">"agencia-digital"</span><span class="codigo-tag">&gt;</span>
  <span class="codigo-tag">&lt;h1&gt;</span><span class="codigo-contenido">Hoolix</span><span class="codigo-tag">&lt;/h1&gt;</span>
  <span class="codigo-tag">&lt;p&gt;</span><span class="codigo-contenido">Transformamos ideas en</span><span class="codigo-tag">&lt;/p&gt;</span>
  <span class="codigo-tag">&lt;span</span> <span class="codigo-attr">class</span>=<span class="codigo-string">"destacado"</span><span class="codigo-tag">&gt;</span>
    <span class="codigo-contenido">experiencias digitales</span>
  <span class="codigo-tag">&lt;/span&gt;</span>
  <span class="codigo-tag">&lt;button</span> <span class="codigo-attr">onClick</span>=<span class="codigo-string">"iniciarProyecto()"</span><span class="codigo-tag">&gt;</span>
    <span class="codigo-contenido">Comienza tu proyecto</span>
  <span class="codigo-tag">&lt;/button&gt;</span>
<span class="codigo-tag">&lt;/div&gt;</span>`;

    // Crear un div temporal para parsear el HTML
    const temp = document.createElement('div');
    temp.innerHTML = codigoHTML;
    const textoPlano = temp.textContent;
    
    let indiceCaracter = 0;
    let textoActual = '';
    
    // Limpiar contenido inicial
    elementoCodigo.innerHTML = '<code><span class="codigo-cursor">|</span></code>';
    
    function escribirCaracter() {
        if (indiceCaracter < textoPlano.length) {
            textoActual += textoPlano[indiceCaracter];
            indiceCaracter++;
            
            // Recrear el HTML con sintaxis highlighting
            const lineas = textoActual.split('\n');
            let htmlFormateado = '';
            
            lineas.forEach((linea, index) => {
                let lineaFormateada = linea;
                
                // Aplicar sintaxis highlighting
                lineaFormateada = lineaFormateada
                    .replace(/(&lt;\/?)([a-z]+)(&gt;?)/g, '<span class="codigo-tag">$1$2$3</span>')
                    .replace(/(\w+)=/g, '<span class="codigo-attr">$1</span>=')
                    .replace(/"([^"]*)"/g, '"<span class="codigo-string">$1</span>"')
                    // Colorear contenido de texto (entre > y <, excluyendo espacios al inicio)
                    .replace(/(&gt;)(\s*)([^<\s][^<]*?)(\s*)(&lt;)/g, '$1$2<span class="codigo-contenido">$3</span>$4$5');
                
                htmlFormateado += lineaFormateada;
                if (index < lineas.length - 1) {
                    htmlFormateado += '\n';
                }
            });
            
            elementoCodigo.innerHTML = '<code>' + htmlFormateado + '<span class="codigo-cursor">|</span></code>';
            
            // Velocidad de escritura variable para efecto más natural
            const velocidad = Math.random() * 50 + 30;
            setTimeout(escribirCaracter, velocidad);
        } else {
            // Al terminar, mantener el cursor parpadeando
            elementoCodigo.innerHTML = '<code>' + codigoHTML + '\n<span class="codigo-cursor">|</span></code>';
        }
    }
    
    // Iniciar la animación después de un pequeño delay
    setTimeout(escribirCaracter, 500);
}

// Ejecutar la animación cuando se carga la página
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animarEscrituraCodigoHero);
} else {
    animarEscrituraCodigoHero();
}


/* ============================================================================
   FIN DEL SCRIPT
   ============================================================================ */

console.log('✅ Todos los scripts de Hoolix cargados correctamente');
