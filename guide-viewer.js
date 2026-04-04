function renderGitHubMarkdown(repoPath, fileDir) {
  var target = document.getElementById('guide-display-area');
  if (!target) {
    return;
  }

  var rawUrl = 'https://raw.githubusercontent.com/AliShah1029384756/' + repoPath + '/main/' + fileDir + '/README.md';
  target.innerHTML = '<p>Loading markdown...</p>';

  fetch(rawUrl)
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Unable to fetch markdown from ' + rawUrl);
      }
      return response.text();
    })
    .then(function (markdown) {
      if (window.marked) {
        target.innerHTML = window.marked.parse(markdown);
      } else {
        target.textContent = markdown;
      }
    })
    .catch(function (error) {
      target.innerHTML = '<p style="color:#f87171;">Failed to load README. Verify path/repo and try again.</p><p>' + error.message + '</p>';
    });
}

function initGuideViewer() {
  var guideDisplay = document.getElementById('guide-display-area');
  var guideSearch = document.getElementById('guideTitleSearch');
  var guideResults = document.getElementById('guideTitleResults');
  var loadDefault = document.getElementById('loadGuideDefault');
  if (!guideDisplay || !guideSearch || !guideResults) {
    return;
  }

  var styleTag = document.createElement('style');
  styleTag.textContent = '' +
    '#guide-display-area{font-family:Inter,system-ui,sans-serif;line-height:1.6;color:inherit;}' +
    '#guide-display-area h1,#guide-display-area h2,#guide-display-area h3{margin-top:1.1rem;margin-bottom:0.6rem;}' +
    '#guide-display-area p,#guide-display-area li{margin-bottom:0.55rem;}' +
    '#guide-display-area pre{background:#1e1e1e;color:#f8f8f2;padding:0.9rem;border-radius:8px;overflow:auto;}' +
    '#guide-display-area code{font-family:JetBrains Mono,monospace;font-size:0.9em;}' +
    '#guide-display-area a{color:#60a5fa;}' +
    '#guide-display-area table{border-collapse:collapse;width:100%;margin:0.8rem 0;}' +
    '#guide-display-area th,#guide-display-area td{border:1px solid rgba(255,255,255,0.12);padding:0.45rem;text-align:left;}';
  document.head.appendChild(styleTag);

  var guides = [
    { title: 'Getting Started', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'Problem Solving', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'System Design', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'Web Development', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'Data Science', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'Machine Learning', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'Security', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'Mobile Development', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'Architecture', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'DevOps', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'Open Source', repo: 'high-impact-student-projects', dir: 'guides' },
    { title: 'Career Path', repo: 'high-impact-student-projects', dir: 'guides' }
  ];

  while (guides.length < 58) {
    guides.push({
      title: 'Guide Topic ' + (guides.length + 1),
      repo: 'high-impact-student-projects',
      dir: 'guides'
    });
  }

  function renderChips(list) {
    guideResults.innerHTML = '';
    list.slice(0, 18).forEach(function (guide) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'viewer-chip';
      chip.textContent = guide.title;
      chip.addEventListener('click', function () {
        renderGitHubMarkdown(guide.repo, guide.dir);
      });
      guideResults.appendChild(chip);
    });

    if (!list.length) {
      guideResults.innerHTML = '<span class="viewer-chip" style="cursor:default;opacity:0.7;">No guide found</span>';
    }
  }

  function filterGuides() {
    var query = guideSearch.value.trim().toLowerCase();
    var filtered = guides.filter(function (guide) {
      return guide.title.toLowerCase().indexOf(query) !== -1;
    });
    renderChips(filtered);
  }

  guideSearch.addEventListener('input', filterGuides);
  if (loadDefault) {
    loadDefault.addEventListener('click', function () {
      renderGitHubMarkdown('high-impact-student-projects', 'guides');
    });
  }

  renderChips(guides);
}

window.renderGitHubMarkdown = renderGitHubMarkdown;
window.initGuideViewer = initGuideViewer;
