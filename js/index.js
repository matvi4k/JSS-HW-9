import { contacts } from "../data/data.js";
import makeMarkup from "../templates/task1.hbs";

const firstName = document.getElementById("first-name");
const secondName = document.getElementById("second-name");
const userPhone = document.getElementById("number");
const userEmail = document.getElementById("email");
const list = document.getElementById("added-contacts");

const btn = document.getElementById("add-contact__btn");

let editContactId = null

const savedContacts = localStorage.getItem("contacts");
if (savedContacts) {
  contacts.push(...JSON.parse(savedContacts));
}

updateList();

function updateList() {
  const markup = makeMarkup(contacts);
  list.innerHTML = markup;
}

btn.addEventListener("click", () => {
  const firstValue = firstName.value.trim()
  const secondValue = secondName.value.trim()
  const phoneValue = userPhone.value.trim()
  const emailValue = userEmail.value.trim()

  if (!firstValue || !secondValue || !phoneValue || !emailValue) return

  if (editContactId) {
    const contact = contacts.find(c => c.id === editContactId)
    if (!contact) return

    contact.firstName = firstValue
    contact.secondName = secondValue
    contact.userTel = phoneValue
    contact.userEmail = emailValue

    editContactId = null
    btn.textContent = "Додати контакт"
  } 
  else {
    contacts.push({
      id: Date.now(),
      firstName: firstValue,
      secondName: secondValue,
      userTel: phoneValue,
      userEmail: emailValue
    })
  }

  localStorage.setItem("contacts", JSON.stringify(contacts))
  updateList()

  firstName.value = ""
  secondName.value = ""
  userPhone.value = ""
  userEmail.value = ""
})


list.addEventListener("click", (e) => {
  if (e.target.dataset.id) {
    const id = Number(e.target.dataset.id)

    const index = contacts.findIndex(contact => contact.id === id)
    if (index === -1) return

    contacts.splice(index, 1)
    localStorage.setItem("contacts", JSON.stringify(contacts))
    updateList()
    return
  }

  if (e.target.dataset.editId) {
    const id = Number(e.target.dataset.editId)
    const contact = contacts.find(contact => contact.id === id)
    if (!contact) return

    firstName.value = contact.firstName
    secondName.value = contact.secondName
    userPhone.value = contact.userTel
    userEmail.value = contact.userEmail

    editContactId = id
    btn.textContent = "Зберегти"
  }
})

