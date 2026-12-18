async function api(path, method = 'GET', data) {
  const response = await fetch('/api/' + path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}
const tabs = document.querySelectorAll('nav button');
const panels = document.querySelectorAll('section');
tabs.forEach((tab, index) => tab.onclick = () => {
  panels.forEach((panel, i) => panel.hidden = i !== index);
  tabs.forEach(button => button.setAttribute('aria-pressed', button === tab));
  document.querySelector('h1').textContent = tab.textContent;
});
let pairs = [];
const selector = document.querySelector('select');
function showPairs(first) {
  const options = first ? [first, ...pairs.filter(pair => pair !== first)] : pairs;
  selector.replaceChildren(...options.map(pair => new Option(pair)));
}
for (const form of document.forms) {
  const message = form.nextElementSibling;
  const list = document.getElementById(form.id + 'List');
  const rates = form.id === 'rates';
  const field = rates ? 'rate' : 'amount';
  const cancel = form.querySelector('[type=reset]');
  function reset() {
    form.reset();
    if (!rates) showPairs();
    delete form.dataset.id;
    cancel.hidden = true;
    message.textContent = rates ? '' : 'Choose a pair and convert an amount.';
  }
  cancel.onclick = reset;
  async function load(savedId) {
    const rows = await api(form.id);
    if (rates) {
      pairs = rows.map(row => row.pair);
      showPairs(selector.form.dataset.id ? selector.value : '');
    }
    list.textContent = rows.length ? '' : rates ? 'Add your first rate below.' : 'No conversions yet.';
    for (const row of rows) {
      const [from, to] = row.pair.split('/');
      const amount = row.amount ?? 1;
      const result = Number((amount * row.rate).toPrecision(12));
      const item = document.createElement('li');
      item.innerHTML = '<span></span><button>Edit</button><button>Delete</button>';
      item.firstChild.textContent = `${amount} ${from} = ${result} ${to}`;
      if (!rates && row.id === savedId) message.textContent = item.firstChild.textContent;
      item.children[1].onclick = () => {
        form.dataset.id = row.id;
        if (!rates) tabs[0].click();
        if (rates) form.elements.pair.value = row.pair;
        else showPairs(row.pair);
        form.elements[field].value = row[field];
        cancel.hidden = false;
        message.textContent = 'Editing ' + row.pair;
        form.elements[field].focus();
      };
      item.lastChild.onclick = () => save('DELETE', row.id);
      list.append(item);
    }
  }
  async function save(method, id) {
    try {
      const pair = form.elements.pair.value.trim().toUpperCase();
      const data = { pair, [field]: form.elements[field].valueAsNumber };
      const saved = await api(form.id + (id ? '/' + id : ''), method, method === 'DELETE' ? undefined : data);
      reset();
      await load(saved.id);
      if (rates || method === 'DELETE') message.textContent = method === 'DELETE' ? 'Deleted.' : 'Rate saved.';
    } catch (error) { message.textContent = error.message; }
  }
  form.onsubmit = event => {
    event.preventDefault();
    save(form.dataset.id ? 'PUT' : 'POST', form.dataset.id);
  };
  reset();
  load().catch(error => message.textContent = error.message);
}
