// custom.js — Rosen & Silver KG Investment Partners
// Дополнительные скрипты / Additional scripts

// ============================================
// FAQ Accordion / FAQ Аккордеон
// ============================================
document.querySelectorAll('.faq-question').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var expanded = this.getAttribute('aria-expanded') === 'true';
    // Close all / Закрыть все
    document.querySelectorAll('.faq-question').forEach(function(b) {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.style.maxHeight = null;
    });
    // Open clicked if it was closed / Открыть нажатый если был закрыт
    if (!expanded) {
      this.setAttribute('aria-expanded', 'true');
      this.nextElementSibling.style.maxHeight = this.nextElementSibling.scrollHeight + 'px';
    }
  });
});

// ============================================
// Каталог объектов недвижимости / Property catalog
// ============================================
function renderProperties() {
  var container = document.getElementById('properties-container');
  if (!container) return;

  fetch('data/properties.json')
    .then(function(r) { return r.json(); })
    .then(function(data) {
      var html = '';
      data.properties.filter(function(p) { return p.active; }).forEach(function(p) {
        var waText = encodeURIComponent('Guten Tag, ich interessiere mich für das Objekt: ' + p.title + ' in ' + p.location + '. Bitte kontaktieren Sie mich.');
        var waUrl = 'https://wa.me/4915225943260?text=' + waText;
        var specsRows = [
          ['Art', p.details.type],
          ['Fläche', p.details.area],
          ['Zustand', p.details.year],
          ['Mietrendite', p.details.mietrendite],
          ['AfA', p.details.afa]
        ].map(function(row) {
          return '<tr><td>' + row[0] + '</td><td>' + row[1] + '</td></tr>';
        }).join('');

        var coverImg = p.cover
          ? '<img src="' + p.cover + '" alt="' + p.title + ' – ' + p.location + '" class="property-cover" loading="lazy" onerror="this.parentNode.innerHTML=\'<div class=property-cover-placeholder>Kein Foto verfügbar</div>\'">'
          : '<div class="property-cover-placeholder">Kein Foto verfügbar</div>';

        var highlightsHtml = p.highlights.map(function(h) {
          return '<li>' + h + '</li>';
        }).join('');

        html += '<article class="property-card">' +
          coverImg +
          '<div class="property-body">' +
            '<div class="property-location">' + p.location + '</div>' +
            '<h3 class="property-title">' + p.title + '</h3>' +
            '<div class="property-price">' + p.priceRange + '</div>' +
            '<ul class="property-highlights">' + highlightsHtml + '</ul>' +
            '<p class="property-summary">' + p.summary + '</p>' +
            '<div class="property-actions">' +
              '<button class="btn-detail" onclick="toggleDetail(this)" data-expanded="false">Mehr erfahren</button>' +
              '<a href="' + waUrl + '" class="btn-whatsapp-prop" target="_blank" rel="noopener">' +
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.121.554 4.111 1.523 5.838L.057 23.707a.5.5 0 00.638.607l5.988-1.57A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 01-5.065-1.381l-.363-.215-3.764.987.996-3.647-.236-.376A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 5.477 10 10-4.477 10-10 10z"/></svg>' +
                'Anfrage per WhatsApp' +
              '</a>' +
            '</div>' +
            '<div class="property-details-panel">' +
              '<div class="property-details-inner">' +
                '<p>' + p.details.description + '</p>' +
                '<table class="property-specs"><tbody>' + specsRows + '</tbody></table>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>';
      });
      container.innerHTML = html;
    })
    .catch(function(err) {
      console.error('Could not load properties:', err);
    });
}

function toggleDetail(btn) {
  var expanded = btn.getAttribute('data-expanded') === 'true';
  var panel = btn.closest('.property-body').querySelector('.property-details-panel');
  if (expanded) {
    btn.setAttribute('data-expanded', 'false');
    btn.textContent = 'Mehr erfahren';
    panel.style.maxHeight = null;
  } else {
    btn.setAttribute('data-expanded', 'true');
    btn.textContent = 'Weniger anzeigen';
    panel.style.maxHeight = panel.scrollHeight + 'px';
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderProperties);
} else {
  renderProperties();
}
