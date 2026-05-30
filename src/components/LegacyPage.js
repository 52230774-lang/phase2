import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const routeMap = {
  'index.html': '/',
  'home.html': '/',
  'about.html': '/about',
  'services.html': '/services',
  'products.html': '/products',
  'contact.html': '/contact',
};

function normalizeLegacyLinks(root) {
  root.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (routeMap[href]) {
      link.setAttribute('href', routeMap[href]);
    }
  });
}

function extractPageMarkup(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const wrapper = document.createElement('div');

  Array.from(doc.body.children).forEach((node) => {
    if (node.tagName === 'NAV' || node.tagName === 'SCRIPT') {
      return;
    }

    wrapper.appendChild(node.cloneNode(true));
  });

  normalizeLegacyLinks(wrapper);

  return {
    markup: wrapper.innerHTML,
    title: doc.title,
  };
}

function LegacyPage({ file }) {
  const [page, setPage] = useState({ markup: '', title: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let isActive = true;

    fetch(`/legacy/${file}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load ${file}`);
        }

        return response.text();
      })
      .then((html) => {
        if (!isActive) {
          return;
        }

        const nextPage = extractPageMarkup(html);
        document.title = nextPage.title || 'HealthyLife Lebanon';
        setPage(nextPage);
        setError('');
      })
      .catch((err) => {
        if (isActive) {
          setError(err.message);
        }
      });

    return () => {
      isActive = false;
    };
  }, [file]);

  useEffect(() => {
    window.submitForm = () => {
      const firstName = document.getElementById('firstName')?.value.trim();
      const email = document.getElementById('email')?.value.trim();

      if (!firstName || !email) {
        alert('Please fill in at least your first name and email address.');
        return;
      }

      document.getElementById('successAlert')?.classList.remove('d-none');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return () => {
      delete window.submitForm;
    };
  }, []);

  function handleClick(event) {
    const link = event.target.closest('a[href]');
    if (!link) {
      return;
    }

    const href = link.getAttribute('href');
    if (href?.startsWith('/')) {
      event.preventDefault();
      navigate(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    window.submitForm?.();
  }

  if (error) {
    return (
      <main className="container py-5">
        <div className="alert alert-danger rounded-3">{error}</div>
      </main>
    );
  }

  if (!page.markup) {
    return (
      <main className="container py-5">
        <div className="text-muted">Loading HealthyLife page...</div>
      </main>
    );
  }

  return (
    <div
      className="legacy-page"
      onClick={handleClick}
      onSubmit={handleSubmit}
      dangerouslySetInnerHTML={{ __html: page.markup }}
    />
  );
}

export default LegacyPage;
