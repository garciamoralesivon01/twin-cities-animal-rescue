const form = document.querySelector('form');
const interest = document.querySelector('#interest');
const availability = document.querySelector('#availability');
const options = {volunteer:'Help with adoption events, supplies or animal care.', foster:'Offer a temporary home while a pet awaits adoption.', adopt:'Ask about available pets and the adoption application.'};
const rules = {name:'Enter your full name.', email:'Enter a valid email address.', interest:'Choose an interest type.', availability:'Enter your availability.', experience:'Describe your experience with pets.'};
const guide = document.createElement('p'); guide.setAttribute('role','status'); interest.closest('p').after(guide);
const status = document.createElement('p'); status.setAttribute('role','status'); form.append(status);
for (const id of Object.keys(rules)) { const field=document.getElementById(id); const error=document.createElement('span'); error.id=id+'-error'; error.style.display='block'; error.style.fontWeight='bold'; error.setAttribute('aria-live','polite'); field.after(error); field.setAttribute('aria-describedby',error.id); }
function updateGuide(){guide.textContent=options[interest.value] || 'Choose an interest to see your next step.';}
function savePreferences(){try{localStorage.setItem('rescue-interest',interest.value);localStorage.setItem('rescue-availability',availability.value);return true;}catch{status.textContent='Browser storage is unavailable.';return false;}}
function restorePreferences(){try{interest.value=localStorage.getItem('rescue-interest')||'';availability.value=localStorage.getItem('rescue-availability')||'';if(interest.value||availability.value)status.textContent='Your saved preferences have been restored.';}catch{status.textContent='Browser storage is unavailable.';}updateGuide();}
function validateField(id){const field=document.getElementById(id);const valid=!!field.value.trim()&&field.validity.valid;document.getElementById(id+'-error').textContent=valid?'':rules[id];field.setAttribute('aria-invalid',String(!valid));return valid;}
interest.addEventListener('change',()=>{updateGuide();savePreferences();});availability.addEventListener('change',savePreferences);
Object.keys(rules).forEach(id=>document.getElementById(id).addEventListener('input',()=>{if(document.getElementById(id).getAttribute('aria-invalid')==='true')validateField(id);}));
form.noValidate=true;
form.addEventListener('submit',event=>{event.preventDefault();const results=Object.keys(rules).map(validateField);if(results.includes(false)){status.textContent='Please correct the highlighted fields.';form.querySelector('[aria-invalid="true"]').focus();return;}if(savePreferences())status.textContent='Your interest form is ready to preview. No inquiry has been sent.';});
restorePreferences();
