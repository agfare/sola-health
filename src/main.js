document.querySelectorAll('[data-store]').forEach(a => a.addEventListener('click', () => posthog.capture('store_link_clicked', { store: a.dataset.store, placement: a.dataset.placement })));
